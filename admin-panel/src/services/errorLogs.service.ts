import { fetcher } from "@/lib/api-client";

export type ErrorLogSeverity = "CRITICAL" | "ERROR" | "WARN";

export interface ErrorRequestContext {
  query?: Record<string, unknown>;
  params?: Record<string, unknown>;
  body?: unknown;
  headers?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface ErrorUserContext {
  userId?: string;
  email?: string;
  role?: string;
  ip?: string;
  origin?: string;
  userAgent?: string;
  [key: string]: unknown;
}

export interface SystemErrorLog {
  id: string;
  errorId: string;
  severity: ErrorLogSeverity | string;
  statusCode: number;
  method: string;
  path: string;
  errorCode?: string | null;
  adminMessage: string;
  technicalMessage: string;
  stackTrace?: string | null;
  requestContext?: ErrorRequestContext | null;
  userContext?: ErrorUserContext | null;
  resolved: boolean;
  resolvedAt?: string | null;
  createdAt: string;
}

export interface ErrorLogStats {
  total: number;
  unresolved: number;
  criticalUnresolved: number;
  last24h: number;
}

export interface ErrorLogsResponse {
  data: SystemErrorLog[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  stats: ErrorLogStats;
}

export interface ResolveErrorLogResponse {
  success: boolean;
  message: string;
  data: SystemErrorLog;
}

export interface ClearErrorLogsResponse {
  success: boolean;
  deletedCount: number;
  message: string;
}

export interface GetErrorLogsParams {
  page?: number;
  limit?: number;
  severity?: ErrorLogSeverity | "";
  statusCode?: number | string;
  method?: string;
  resolved?: boolean | "all";
  search?: string;
}

export const errorLogsService = {
  async getErrorLogs(params: GetErrorLogsParams = {}): Promise<ErrorLogsResponse> {
    const query = new URLSearchParams();
    if (params.page !== undefined) query.set("page", String(params.page));
    if (params.limit !== undefined) query.set("limit", String(params.limit));
    if (params.severity) query.set("severity", params.severity);
    if (params.statusCode !== undefined && params.statusCode !== "") {
      query.set("statusCode", String(params.statusCode));
    }
    if (params.method) query.set("method", params.method);
    if (params.resolved !== undefined && params.resolved !== "all") {
      query.set("resolved", String(params.resolved));
    }
    if (params.search?.trim()) query.set("search", params.search.trim());

    const qs = query.toString();
    return fetcher<ErrorLogsResponse>(`/error-logs${qs ? `?${qs}` : ""}`);
  },

  async getErrorLogById(id: string): Promise<SystemErrorLog> {
    const res = await fetcher<SystemErrorLog | { data: SystemErrorLog }>(
      `/error-logs/${encodeURIComponent(id)}`
    );
    if (res && typeof res === "object" && "data" in res && res.data && !("severity" in res)) {
      return res.data;
    }
    return res as SystemErrorLog;
  },

  async toggleResolveErrorLog(id: string, resolved: boolean): Promise<SystemErrorLog> {
    const res = await fetcher<ResolveErrorLogResponse | SystemErrorLog>(
      `/error-logs/${encodeURIComponent(id)}/resolve`,
      {
        method: "PATCH",
        body: JSON.stringify({ resolved }),
      }
    );
    if (res && typeof res === "object" && "data" in res && res.data) {
      return res.data;
    }
    return res as SystemErrorLog;
  },

  async clearErrorLogs(onlyResolved: boolean = true): Promise<ClearErrorLogsResponse> {
    return fetcher<ClearErrorLogsResponse>(
      `/error-logs/clear?onlyResolved=${String(onlyResolved)}`,
      {
        method: "DELETE",
      }
    );
  },
};
