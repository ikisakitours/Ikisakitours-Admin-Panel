"use client";

import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Loader2,
  RotateCcw,
  Terminal,
  UserCheck,
  X,
} from "lucide-react";
import type { SystemErrorLog } from "@/services/errorLogs.service";
import {
  MethodBadge,
  SeverityBadge,
  StatusCodeBadge,
  formatRelativeTime,
  formatVercelTimestamp,
} from "./ErrorLogTable";

interface ErrorDetailModalProps {
  log: SystemErrorLog;
  loadingDetail?: boolean;
  updatingResolve?: boolean;
  onClose: () => void;
  onToggleResolve: (id: string, resolved: boolean) => void;
}

export function ErrorDetailModal({
  log,
  loadingDetail = false,
  updatingResolve = false,
  onClose,
  onToggleResolve,
}: ErrorDetailModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const copy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // ignore
    }
  };

  const formattedRequestContext = log.requestContext
    ? JSON.stringify(
        {
          query: log.requestContext.query ?? {},
          params: log.requestContext.params ?? {},
          body: log.requestContext.body ?? {},
          headers: log.requestContext.headers ?? {},
        },
        null,
        2
      )
    : null;

  const userCtx = log.userContext || {};
  const userRows = [
    { label: "userId", value: userCtx.userId },
    { label: "email", value: userCtx.email },
    { label: "role", value: userCtx.role },
    { label: "ip", value: userCtx.ip },
    { label: "origin", value: userCtx.origin },
    { label: "userAgent", value: userCtx.userAgent },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-150"
      />

      {/* Vercel-Style Technical Inspector Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Developer diagnostic log ${log.errorId}`}
        className="relative z-10 flex max-h-[94vh] w-[96vw] max-w-5xl flex-col bg-slate-50 rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* 1. VERCEL DARK HEADER */}
        <div className="bg-slate-950 text-white px-6 py-5 border-b border-slate-800 shrink-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-white/10 border border-white/15 px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                {log.errorId}
              </span>
              <button
                type="button"
                onClick={() => copy(log.errorId, "errorId")}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-slate-200 hover:bg-white/15 transition-colors cursor-pointer"
              >
                {copiedField === "errorId" ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy ID
                  </>
                )}
              </button>

              <SeverityBadge severity={log.severity} />
              <StatusCodeBadge code={log.statusCode} />

              {log.errorCode && (
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
                  {log.errorCode}
                </span>
              )}

              {loadingDetail && (
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
                  <Loader2 className="w-3 h-3 animate-spin" /> Syncing
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={updatingResolve}
                onClick={() => onToggleResolve(log.id, !log.resolved)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                  log.resolved
                    ? "bg-amber-500/20 text-amber-200 border border-amber-400/40 hover:bg-amber-500/30"
                    : "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                }`}
              >
                {updatingResolve ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : log.resolved ? (
                  <RotateCcw className="w-3.5 h-3.5" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                )}
                <span>{log.resolved ? "Reopen" : "Mark as Resolved"}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close inspector"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Method + Path + Timestamp */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-white/10">
            <div className="flex items-center gap-2 min-w-0">
              <MethodBadge method={log.method} />
              <code className="font-mono text-xs sm:text-sm font-bold text-slate-100 break-all">
                {log.path}
              </code>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 shrink-0">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{formatVercelTimestamp(log.createdAt)}</span>
              <span className="text-slate-600">({formatRelativeTime(log.createdAt)})</span>
            </div>
          </div>
        </div>

        {/* 2. SCROLLABLE DIAGNOSTICS BODY */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4">
          {/* Admin Saw (UI Message) */}
          <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                Admin Saw (UI Message)
              </h3>
              <button
                type="button"
                onClick={() => copy(log.adminMessage, "adminMessage")}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              >
                {copiedField === "adminMessage" ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <p className="text-xs font-medium text-slate-800 bg-amber-50/70 border border-amber-200/70 rounded-xl p-3 leading-relaxed">
              {log.adminMessage}
            </p>
          </div>

          {/* Technical Error Message */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-red-600" />
                Technical Error Message (Raw PG / NestJS / Runtime)
              </h3>
              <button
                type="button"
                onClick={() => copy(log.technicalMessage, "technicalMessage")}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              >
                {copiedField === "technicalMessage" ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="p-3.5 rounded-xl border border-red-200 bg-red-50/50 text-xs font-mono text-red-950 whitespace-pre-wrap break-words leading-relaxed">
              {log.technicalMessage}
            </pre>
          </div>

          {/* Stack Trace */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-slate-700" />
                Stack Trace
              </h3>
              {log.stackTrace && (
                <button
                  type="button"
                  onClick={() => copy(log.stackTrace!, "stackTrace")}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedField === "stackTrace" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      Copied Stack Trace
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy Stack Trace
                    </>
                  )}
                </button>
              )}
            </div>
            {log.stackTrace ? (
              <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
                <pre className="p-4 text-[11px] font-mono text-slate-200 leading-relaxed overflow-auto max-h-64">
                  {log.stackTrace}
                </pre>
              </div>
            ) : (
              <p className="text-xs font-mono text-slate-400 italic p-3 bg-slate-50 rounded-xl border border-slate-200">
                No stack trace recorded for this error.
              </p>
            )}
          </div>

          {/* Request Context */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                Request Context (query, params, body, headers)
              </h3>
              {formattedRequestContext && (
                <button
                  type="button"
                  onClick={() => copy(formattedRequestContext, "requestContext")}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedField === "requestContext" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      Copied JSON
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy JSON
                    </>
                  )}
                </button>
              )}
            </div>
            {formattedRequestContext ? (
              <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden">
                <pre className="p-4 text-[11px] font-mono text-emerald-200 leading-relaxed overflow-auto max-h-64">
                  {formattedRequestContext}
                </pre>
              </div>
            ) : (
              <p className="text-xs font-mono text-slate-400 italic p-3 bg-slate-50 rounded-xl border border-slate-200">
                No requestContext captured.
              </p>
            )}
          </div>

          {/* User & Network Context */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-slate-700" />
                User &amp; Network Context
              </h3>
              {log.userContext && (
                <button
                  type="button"
                  onClick={() => copy(JSON.stringify(log.userContext, null, 2), "userContext")}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedField === "userContext" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {userRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50"
                >
                  <span className="text-[11px] font-mono font-bold text-slate-500 shrink-0">
                    {row.label}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-slate-800 break-all text-right">
                    {row.value ? String(row.value) : "—"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. FOOTER */}
        <div className="bg-white border-t border-slate-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="text-xs font-mono text-slate-500">
            {log.resolved && log.resolvedAt
              ? `Resolved at ${formatVercelTimestamp(log.resolvedAt)}`
              : "Status: Open / Unresolved"}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => copy(JSON.stringify(log, null, 2), "fullLog")}
              className="px-4 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              {copiedField === "fullLog" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Full JSON Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Full JSON
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-xs font-extrabold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
