"use client";

import React from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import type { SystemErrorLog } from "@/services/errorLogs.service";

export function SeverityBadge({ severity }: { severity?: string | null }) {
  const norm = (severity || "ERROR").toUpperCase();
  const cfg =
    norm === "CRITICAL"
      ? {
          icon: <ShieldAlert className="w-3 h-3" />,
          cls: "bg-red-100 text-red-800 border-red-300",
        }
      : norm === "WARN" || norm === "WARNING"
        ? {
            icon: <AlertTriangle className="w-3 h-3" />,
            cls: "bg-amber-100 text-amber-800 border-amber-300",
          }
        : {
            icon: <AlertCircle className="w-3 h-3" />,
            cls: "bg-orange-100 text-orange-800 border-orange-300",
          };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[10px] font-extrabold uppercase tracking-wide border ${cfg.cls}`}
    >
      {cfg.icon}
      {norm}
    </span>
  );
}

export function StatusCodeBadge({ code }: { code?: number }) {
  if (!code) return null;
  const cls =
    code >= 500
      ? "bg-red-950 text-red-200 border-red-800"
      : code >= 400
        ? "bg-orange-950 text-orange-200 border-orange-800"
        : "bg-emerald-950 text-emerald-200 border-emerald-800";

  return (
    <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border ${cls}`}>
      {code}
    </span>
  );
}

export function MethodBadge({ method }: { method?: string | null }) {
  const m = (method || "GET").toUpperCase();
  const cls =
    m === "DELETE"
      ? "text-red-700 bg-red-50 border-red-200"
      : m === "POST"
        ? "text-emerald-700 bg-emerald-50 border-emerald-200"
        : m === "PATCH" || m === "PUT"
          ? "text-amber-700 bg-amber-50 border-amber-200"
          : "text-sky-700 bg-sky-50 border-sky-200";

  return (
    <span className={`font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded border ${cls}`}>
      {m}
    </span>
  );
}

export function formatVercelTimestamp(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

export function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface ErrorLogTableProps {
  logs: SystemErrorLog[];
  loading: boolean;
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  onPageChange: (nextPage: number) => void;
  onSelectLog: (log: SystemErrorLog) => void;
}

export function ErrorLogTable({
  logs,
  loading,
  total,
  page,
  limit,
  hasMore,
  onPageChange,
  onSelectLog,
}: ErrorLogTableProps) {
  if (loading && logs.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <div className="px-5 py-3 bg-slate-950 text-slate-400 font-mono text-[10px] uppercase tracking-widest">
          Streaming PostgreSQL Error Logs...
        </div>
        <div className="divide-y divide-slate-100">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="px-5 py-3.5 flex items-center gap-4 animate-pulse">
              <div className="h-3.5 w-28 bg-slate-200 rounded" />
              <div className="h-5 w-16 bg-slate-200 rounded" />
              <div className="h-5 w-10 bg-slate-200 rounded" />
              <div className="h-3.5 flex-1 bg-slate-100 rounded" />
              <div className="h-5 w-20 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
      {/* Vercel-style monospace table header */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[920px]">
          <thead>
            <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-mono text-[10px] uppercase tracking-wider">
              <th className="py-3 px-4 font-bold">Timestamp</th>
              <th className="py-3 px-3 font-bold">Severity</th>
              <th className="py-3 px-3 font-bold">Status</th>
              <th className="py-3 px-3 font-bold">Method &amp; Path</th>
              <th className="py-3 px-3 font-bold">Error ID</th>
              <th className="py-3 px-3 font-bold">Code</th>
              <th className="py-3 px-3 font-bold">Technical Message</th>
              <th className="py-3 px-4 font-bold text-right">State</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 text-xs">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-16 text-center">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <CheckCircle2 className="w-9 h-9 text-emerald-500" />
                    <p className="text-sm font-bold text-slate-700">
                      No matching developer error logs
                    </p>
                    <p className="text-xs text-slate-400">
                      System is healthy or adjust your filters above.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr
                  key={log.id}
                  onClick={() => onSelectLog(log)}
                  className={`group cursor-pointer transition-colors ${
                    log.resolved
                      ? "bg-slate-50/50 opacity-70 hover:opacity-100 hover:bg-slate-100/70"
                      : "hover:bg-slate-50"
                  }`}
                >
                  {/* Timestamp */}
                  <td
                    className="py-3 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap"
                    title={formatRelativeTime(log.createdAt)}
                  >
                    {formatVercelTimestamp(log.createdAt)}
                  </td>

                  {/* Severity */}
                  <td className="py-3 px-3 whitespace-nowrap">
                    <SeverityBadge severity={log.severity} />
                  </td>

                  {/* HTTP Status */}
                  <td className="py-3 px-3 whitespace-nowrap">
                    <StatusCodeBadge code={log.statusCode} />
                  </td>

                  {/* Method + Path */}
                  <td className="py-3 px-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <MethodBadge method={log.method} />
                      <span
                        className="font-mono text-[11px] font-semibold text-slate-800 max-w-[210px] truncate"
                        title={log.path}
                      >
                        {log.path}
                      </span>
                    </div>
                  </td>

                  {/* errorId */}
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="font-mono text-[11px] font-bold text-slate-900 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                      {log.errorId}
                    </span>
                  </td>

                  {/* errorCode */}
                  <td className="py-3 px-3 whitespace-nowrap font-mono text-[11px] text-slate-500">
                    {log.errorCode || "—"}
                  </td>

                  {/* Truncated technicalMessage */}
                  <td className="py-3 px-3 max-w-[300px]">
                    <p
                      className="font-mono text-[11px] text-slate-700 truncate group-hover:text-slate-950"
                      title={log.technicalMessage}
                    >
                      {log.technicalMessage}
                    </p>
                  </td>

                  {/* Resolved Status */}
                  <td className="py-3 px-4 whitespace-nowrap text-right">
                    {log.resolved ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3" />
                        Resolved
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        Unresolved
                      </span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-5 py-3 border-t border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-mono text-[11px] text-slate-500">
          Page <strong className="text-slate-800">{page}</strong> · Showing{" "}
          <strong className="text-slate-800">{logs.length}</strong> of{" "}
          <strong className="text-slate-800">{total}</strong> logs (limit {limit})
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1 || loading}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <button
            type="button"
            disabled={!hasMore || loading}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
