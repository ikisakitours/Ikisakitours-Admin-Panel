"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Info,
  CheckCircle2,
  X,
  ExternalLink,
  Clock,
  ChevronRight,
  Layers,
} from "lucide-react";
import type { AdminErrorLog, ErrorSeverity, ErrorSource } from "../data/errorLogMockData";

// ─── Shared micro-components ─────────────────────────────────────────────────

export function SeverityBadge({ severity }: { severity: ErrorSeverity }) {
  const cfg: Record<ErrorSeverity, { icon: React.ReactNode; cls: string }> = {
    critical: {
      icon: <AlertCircle className="w-3 h-3" />,
      cls: "bg-red-100 text-red-800 border-red-300",
    },
    error: {
      icon: <AlertTriangle className="w-3 h-3" />,
      cls: "bg-orange-100 text-orange-800 border-orange-300",
    },
    warning: {
      icon: <AlertTriangle className="w-3 h-3" />,
      cls: "bg-amber-100 text-amber-800 border-amber-300",
    },
    info: {
      icon: <Info className="w-3 h-3" />,
      cls: "bg-blue-100 text-blue-800 border-blue-300",
    },
  };
  const { icon, cls } = cfg[severity];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase tracking-wide border ${cls}`}
    >
      {icon}
      {severity}
    </span>
  );
}

export function StatusCodeBadge({ code }: { code?: number }) {
  if (!code) return null;
  const cls =
    code >= 500
      ? "bg-red-900/80 text-red-200"
      : code >= 400
      ? "bg-orange-900/70 text-orange-200"
      : "bg-emerald-900/60 text-emerald-200";
  return (
    <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${cls}`}>
      {code}
    </span>
  );
}

export function SourceBadge({ source }: { source: ErrorSource }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-lg border border-slate-200 bg-slate-50 text-[10px] font-mono font-semibold text-slate-600">
      {source.replace(/-service$/, "")}
    </span>
  );
}

export function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function absoluteTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

// ─── ErrorLogTable ────────────────────────────────────────────────────────────

export type SortKey = "timestamp" | "severity" | "source" | "statusCode";
export type SortDir = "asc" | "desc";

interface ErrorLogTableProps {
  logs: AdminErrorLog[];
  total: number;
  dismissed: number;
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (k: SortKey) => void;
  onDismiss: (id: string) => void;
  onOpenDetail: (log: AdminErrorLog) => void;
}

export function ErrorLogTable({
  logs,
  total,
  dismissed,
  sortKey,
  sortDir,
  onSort,
  onDismiss,
  onOpenDetail,
}: ErrorLogTableProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const SortBtn = ({ label, k }: { label: string; k: SortKey }) => (
    <button
      type="button"
      onClick={() => onSort(k)}
      className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-700 transition-colors cursor-pointer select-none"
    >
      {label}
      <ChevronRight
        className={`w-3 h-3 transition-transform ${
          sortKey === k ? (sortDir === "desc" ? "rotate-90" : "-rotate-90") : "opacity-30"
        }`}
      />
    </button>
  );

  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
      {/* Table header */}
      <div className="grid grid-cols-[1fr_auto_auto_auto_auto] items-center gap-4 px-5 py-3 bg-slate-50/80 border-b border-slate-200">
        <SortBtn label="Title / Message" k="timestamp" />
        <SortBtn label="Severity" k="severity" />
        <SortBtn label="Source" k="source" />
        <SortBtn label="Status" k="statusCode" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Actions
        </span>
      </div>

      {/* Rows */}
      {logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          <p className="text-sm font-semibold text-slate-600">No errors match your filters</p>
          <p className="text-xs text-slate-400">All clear — or adjust your filters above.</p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {logs.map((log) => (
            <div
              key={log.id}
              className={`transition-colors ${
                log.dismissed ? "opacity-50 hover:opacity-70 bg-slate-50/40" : "hover:bg-slate-50/60"
              }`}
            >
              {/* Main Row */}
              <div
                className="grid grid-cols-[1fr_auto_auto_auto_auto] items-center gap-4 px-5 py-3.5 cursor-pointer"
                onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
              >
                {/* Title + meta */}
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <ChevronRight
                      className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${
                        expandedId === log.id ? "rotate-90" : ""
                      }`}
                    />
                    <span className="text-xs font-bold text-slate-800 truncate">
                      {log.title}
                    </span>
                    {log.count > 1 && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-slate-900 text-white text-[9px] font-bold font-mono shrink-0">
                        ×{log.count}
                      </span>
                    )}
                  </div>
                  <div className="pl-5 flex items-center gap-2 text-[10px] text-slate-400">
                    <Clock className="w-3 h-3 shrink-0" />
                    <span title={absoluteTime(log.timestamp)}>
                      {relativeTime(log.timestamp)}
                    </span>
                    {log.endpoint && (
                      <>
                        <span className="text-slate-200">·</span>
                        <span className="font-mono truncate max-w-[200px]">{log.endpoint}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="shrink-0">
                  <SeverityBadge severity={log.severity} />
                </div>
                <div className="shrink-0">
                  <SourceBadge source={log.source} />
                </div>
                <div className="shrink-0">
                  <StatusCodeBadge code={log.statusCode} />
                </div>

                {/* Actions */}
                <div className="shrink-0 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDetail(log);
                    }}
                    title="View full details"
                    className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                  {!log.dismissed && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDismiss(log.id);
                      }}
                      title="Dismiss this error"
                      className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Inline expand preview */}
              {expandedId === log.id && (
                <div className="px-9 pb-4 space-y-2 border-t border-slate-100 bg-slate-50/60">
                  <p className="pt-3 text-[11px] text-slate-700 font-mono leading-relaxed break-words">
                    {log.message}
                  </p>
                  {log.rawResponse && (
                    <pre className="text-[10px] text-slate-600 font-mono bg-slate-100 rounded-xl p-3 overflow-x-auto max-h-32 leading-relaxed">
                      {log.rawResponse}
                    </pre>
                  )}
                  {log.count > 1 && (
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <Layers className="w-3 h-3" />
                      <span>
                        Seen <strong className="text-slate-600">{log.count}×</strong> — most recent:{" "}
                        {absoluteTime(log.timestamp)}
                      </span>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenDetail(log)}
                    className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition-colors cursor-pointer flex items-center gap-1 pt-0.5"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Open full details
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Table footer */}
      <div className="px-5 py-3 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between text-[10px] text-slate-400">
        <span>
          Showing <strong className="text-slate-600">{logs.length}</strong> of{" "}
          <strong className="text-slate-600">{total}</strong> total entries
        </span>
        <span className="font-mono">{dismissed} dismissed</span>
      </div>
    </div>
  );
}
