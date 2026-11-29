// ─────────────────────────────────────────────────────────────────────────────
// Admin Error Log Store — Singleton In-Memory Buffer
// ─────────────────────────────────────────────────────────────────────────────
// This singleton captures errors from anywhere in the app and feeds them
// into the Error Log Monitor page.
//
// USAGE IN SERVICE FILES:
//   import { errorLogStore } from "@/lib/errorLogStore";
//
//   catch (error: unknown) {
//     errorLogStore.push({
//       severity: "error",
//       title: "Package creation failed",
//       message: parseErrorMessage(error),
//       source: "package-service",
//       endpoint: "POST /api/addpackages",
//       statusCode: (error as any)?.status ?? 500,
//       rawResponse: JSON.stringify((error as any)?.data),
//     });
//   }
//
// CONNECT TO REAL BACKEND:
//   Replace the in-memory buffer with a POST to your logging API endpoint.
//   The shape matches AdminErrorLog from errorLogMockData.ts exactly.
// ─────────────────────────────────────────────────────────────────────────────

import {
  AdminErrorLog,
  ErrorSeverity,
  ErrorSource,
} from "@/app/error-logs/data/errorLogMockData";

type PushInput = Omit<AdminErrorLog, "id" | "timestamp" | "dismissed" | "count">;

type Listener = (logs: AdminErrorLog[]) => void;

class ErrorLogStore {
  private logs: AdminErrorLog[] = [];
  private listeners: Listener[] = [];
  private readonly MAX = 200; // Keep latest 200 errors in memory

  push(input: PushInput): void {
    // Deduplication: if same title + source seen recently, increment count
    const existing = this.logs.find(
      (l) => l.title === input.title && l.source === input.source && !l.dismissed
    );

    if (existing) {
      existing.count += 1;
      existing.timestamp = new Date().toISOString(); // bump to latest time
    } else {
      const newLog: AdminErrorLog = {
        ...input,
        id: `err_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        dismissed: false,
        count: 1,
      };
      this.logs = [newLog, ...this.logs].slice(0, this.MAX);
    }

    this.notify();

    // Mirror to console for local debugging
    const level = input.severity === "critical" || input.severity === "error" ? "error" : "warn";
    console[level](
      `[AdminErrorLog] [${input.severity.toUpperCase()}] ${input.title}`,
      {
        endpoint: input.endpoint,
        statusCode: input.statusCode,
        message: input.message,
      }
    );
  }

  dismiss(id: string): void {
    const log = this.logs.find((l) => l.id === id);
    if (log) {
      log.dismissed = true;
      this.notify();
    }
  }

  dismissAll(): void {
    this.logs = this.logs.map((l) => ({ ...l, dismissed: true }));
    this.notify();
  }

  getAll(): AdminErrorLog[] {
    return [...this.logs];
  }

  getActive(): AdminErrorLog[] {
    return this.logs.filter((l) => !l.dismissed);
  }

  subscribe(listener: Listener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify(): void {
    const snapshot = this.getAll();
    this.listeners.forEach((l) => l(snapshot));
  }
}

// Global singleton — safe to import anywhere
export const errorLogStore = new ErrorLogStore();

// ─────────────────────────────────────────────────────────────────────────────
// Helper: Build a push payload from a caught error (Axios / fetch / JS Error)
// ─────────────────────────────────────────────────────────────────────────────
export function buildErrorLogEntry(
  error: unknown,
  overrides: {
    title: string;
    source: ErrorSource;
    endpoint?: string;
    severity?: ErrorSeverity;
    context?: Record<string, string | number | boolean>;
  }
): PushInput {
  let message = "Unknown error occurred";
  let statusCode: number | undefined;
  let rawResponse: string | undefined;
  let stack: string | undefined;

  if (error instanceof Error) {
    message = error.message;
    stack = error.stack;
  }

  // Axios-style error
  if (typeof error === "object" && error !== null) {
    const e = error as Record<string, unknown>;
    if (e.response && typeof e.response === "object") {
      const res = e.response as Record<string, unknown>;
      statusCode = res.status as number;
      rawResponse = JSON.stringify(res.data, null, 2);

      // Extract NestJS ValidationPipe array messages
      const data = res.data as Record<string, unknown>;
      if (Array.isArray(data?.message)) {
        message = (data.message as string[]).join("; ");
      } else if (typeof data?.message === "string") {
        message = data.message;
      } else if (typeof data?.error === "string") {
        message = data.error;
      }
    } else if (typeof e.message === "string") {
      message = e.message;
    }
  }

  const severity: ErrorSeverity =
    overrides.severity ??
    (statusCode && statusCode >= 500
      ? "critical"
      : statusCode && statusCode >= 400
      ? "error"
      : "error");

  return {
    severity,
    title: overrides.title,
    message,
    source: overrides.source,
    endpoint: overrides.endpoint,
    statusCode,
    rawResponse,
    stack,
    context: overrides.context,
  };
}
