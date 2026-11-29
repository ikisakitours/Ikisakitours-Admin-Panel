"use client";

import React, { useState, useEffect } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Bug,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  Info,
  Layers,
  Server,
  ShieldAlert,
  X,
} from "lucide-react";
import type { AdminErrorLog, ErrorSeverity, ErrorSource } from "../data/errorLogMockData";
import { absoluteTime, relativeTime } from "./ErrorLogTable";

interface ErrorDetailModalProps {
  log: AdminErrorLog;
  onClose: () => void;
  onDismiss: (id: string) => void;
}

export function ErrorDetailModal({ log, onClose, onDismiss }: ErrorDetailModalProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Close with Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const copy = (text: string, field: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    });
  };

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(log.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // ignore
    }
  };

  // Severity configurations aligned with enterprise styling
  const severityConfig: Record<
    ErrorSeverity,
    {
      label: string;
      pillClass: string;
      dotClass: string;
      icon: React.ReactNode;
      bannerBorder: string;
      bannerBg: string;
    }
  > = {
    critical: {
      label: "Critical Error",
      pillClass: "bg-red-500/15 text-red-300 border-red-500/30",
      dotClass: "bg-red-400 animate-ping",
      icon: <ShieldAlert className="w-4 h-4 text-red-400" />,
      bannerBorder: "border-red-300",
      bannerBg: "bg-red-50",
    },
    error: {
      label: "Backend Error",
      pillClass: "bg-orange-500/15 text-orange-300 border-orange-500/30",
      dotClass: "bg-orange-400",
      icon: <AlertCircle className="w-4 h-4 text-orange-400" />,
      bannerBorder: "border-orange-300",
      bannerBg: "bg-orange-50",
    },
    warning: {
      label: "Warning Alert",
      pillClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      dotClass: "bg-amber-400",
      icon: <AlertTriangle className="w-4 h-4 text-amber-400" />,
      bannerBorder: "border-amber-300",
      bannerBg: "bg-amber-50",
    },
    info: {
      label: "System Notice",
      pillClass: "bg-blue-500/15 text-blue-300 border-blue-500/30",
      dotClass: "bg-blue-400",
      icon: <Info className="w-4 h-4 text-blue-400" />,
      bannerBorder: "border-blue-300",
      bannerBg: "bg-blue-50",
    },
  };

  const sevCfg = severityConfig[log.severity] || severityConfig.error;
  const isHttpError = Boolean(log.statusCode && log.statusCode >= 400);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-4">
      {/* Backdrop (Matching BookingDetailsModal full viewport coverage) */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs animate-in fade-in duration-150"
      />

      {/* Wide & Tall Enterprise Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Error details for ${log.id}`}
        className="relative z-10 flex max-h-[95vh] w-[96vw] max-w-5xl flex-col bg-slate-50 rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* 1. BRAND HEADER (Matching BookingDetailsModal spacious dark header) */}
        <div className="bg-slate-950 text-white px-6 sm:px-7 py-5 border-b border-slate-800 shrink-0">
          {/* Top Row: Log ID, Copy Button, Source Badge, Severity Pill & Close */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-red-500/15 border border-red-400/35 px-2.5 py-1 font-mono text-xs font-extrabold tracking-wider text-red-300">
                #{log.id}
              </span>
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-slate-200 hover:bg-white/15 transition-colors cursor-pointer"
              >
                {copiedId ? (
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

              {/* Source service pill */}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 border border-slate-700 px-2.5 py-1 text-[11px] font-mono font-bold text-slate-300">
                <Server className="w-3 h-3 text-slate-400" />
                {log.source}
              </span>

              {/* Status Code badge */}
              {log.statusCode && (
                <span
                  className={`inline-flex items-center rounded-lg px-2 py-0.5 font-mono text-[11px] font-black ${
                    log.statusCode >= 500
                      ? "bg-red-500/20 text-red-300 border border-red-500/40"
                      : "bg-orange-500/20 text-orange-300 border border-orange-500/40"
                  }`}
                >
                  HTTP {log.statusCode}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {/* Severity Pill */}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-extrabold ${sevCfg.pillClass}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${sevCfg.dotClass}`} />
                {sevCfg.label}
              </span>

              {/* Dismissed badge */}
              {log.dismissed && (
                <span className="inline-flex items-center rounded-full bg-slate-800 border border-slate-700 px-2.5 py-1 text-[11px] font-bold text-slate-400">
                  Dismissed
                </span>
              )}

              {/* Close X Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:bg-red-500 hover:border-red-500 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>

          {/* Middle Row: Full Error Title with Icon */}
          <div className="mt-3 flex items-start gap-2.5">
            <Bug className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug">
              {log.title}
            </h2>
          </div>

          {/* Bottom Meta Row: Timestamp, Endpoint, Occurrences */}
          <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-slate-400">Captured:</span>
              <strong className="text-white">{absoluteTime(log.timestamp)}</strong>
              <span className="text-slate-500">({relativeTime(log.timestamp)})</span>
            </span>

            {log.endpoint && (
              <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="text-slate-400">Endpoint:</span>
                <strong className="text-white bg-white/10 px-1.5 py-0.5 rounded text-[11px]">
                  {log.endpoint}
                </strong>
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <Layers className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span>Frequency:</span>
              <strong className="text-white">{log.count} {log.count === 1 ? "occurrence" : "occurrences"}</strong>
            </span>
          </div>
        </div>

        {/* 2. DYNAMIC INTERNAL SCROLL AREA */}
        <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4">
          {/* CRITICAL / HIGH IMPACT SECURITY / REPEAT BANNER */}
          {log.severity === "critical" && (
            <div className="rounded-2xl border-2 border-red-300 bg-red-50 px-4 py-3 flex items-center gap-3 shadow-xs">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white shadow-xs">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div className="text-xs text-red-950 leading-relaxed">
                <strong className="uppercase tracking-wider mr-1.5 text-red-700">
                  Critical Exception:
                </strong>
                This error halted backend execution or rejected database operations. Please review the
                raw response below or check the server runtime logs immediately.
              </div>
            </div>
          )}

          {/* SECTION 1: EXECUTION DETAILS OVERVIEW GRID */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Server className="w-4 h-4 text-slate-400" />
              Request &amp; Environment Diagnostics
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  HTTP Status
                </span>
                <span className="font-mono text-sm font-extrabold text-slate-800">
                  {log.statusCode ? `HTTP ${log.statusCode}` : "Client / Network"}
                </span>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Source Service
                </span>
                <span className="font-mono text-sm font-bold text-slate-800 truncate block">
                  {log.source}
                </span>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Severity Tier
                </span>
                <span className="text-sm font-extrabold capitalize text-slate-800">
                  {log.severity}
                </span>
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Total Seen
                </span>
                <span className="font-mono text-sm font-black text-slate-800">
                  {log.count}×
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 2: ERROR MESSAGE CARD */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                Parsed Error Message
              </h3>
              <button
                type="button"
                onClick={() => copy(log.message, "message")}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
              >
                {copiedField === "message" ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-xl border border-red-200/80 bg-red-50/50 p-4">
              <p className="text-xs text-red-950 font-mono leading-relaxed whitespace-pre-wrap break-words">
                {log.message}
              </p>
            </div>
          </div>

          {/* SECTION 3: RAW BACKEND RESPONSE BODY (DARK TERMINAL JSON) */}
          {log.rawResponse && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-slate-500" />
                  Raw Server Response Payload (JSON)
                </h3>
                <button
                  type="button"
                  onClick={() => copy(log.rawResponse!, "raw")}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedField === "raw" ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span>Copied JSON</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy JSON</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-inner">
                <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/60 text-[10px] font-mono text-slate-400">
                  <span>RESPONSE BODY</span>
                  <span>application/json</span>
                </div>
                <pre className="p-4 text-[11px] font-mono text-slate-200 leading-relaxed overflow-x-auto max-h-60 selection:bg-red-900 selection:text-white">
                  {log.rawResponse}
                </pre>
              </div>
            </div>
          )}

          {/* SECTION 4: CONTEXT METADATA */}
          {log.context && Object.keys(log.context).length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Trigger Context &amp; Payload Parameters
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {Object.entries(log.context).map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-start justify-between gap-3 p-3 rounded-xl border border-slate-100 bg-slate-50/80"
                  >
                    <span className="text-[11px] font-mono font-bold text-slate-500">{k}:</span>
                    <span className="text-xs font-mono font-semibold text-slate-800 break-all text-right">
                      {String(v)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 5: STACK TRACE (IF PRESENT) */}
          {log.stack && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                JavaScript Stack Trace
              </h3>
              <pre className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-[10px] font-mono text-slate-700 leading-relaxed overflow-x-auto max-h-48">
                {log.stack}
              </pre>
            </div>
          )}
        </div>

        {/* 3. CLEAN ACTION FOOTER (Matching BookingDetailsModal footer pattern) */}
        <div className="bg-white border-t border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className={`inline-block w-2 h-2 rounded-full ${sevCfg.dotClass}`} />
            <span>
              Recorded at <strong className="text-slate-800">{absoluteTime(log.timestamp)}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {!log.dismissed && (
              <button
                type="button"
                onClick={() => {
                  onDismiss(log.id);
                  onClose();
                }}
                className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                Mark as Dismissed
              </button>
            )}

            <button
              type="button"
              onClick={() => copy(JSON.stringify(log, null, 2), "full")}
              className="px-4 py-2 text-xs font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow-2xs"
            >
              {copiedField === "full" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Full JSON Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Full Diagnostic JSON</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-xs font-extrabold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
