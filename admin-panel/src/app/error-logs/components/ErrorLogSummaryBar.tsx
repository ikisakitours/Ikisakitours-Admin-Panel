"use client";

import React from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldAlert,
} from "lucide-react";
import type { AdminErrorLog } from "../data/errorLogMockData";

interface ErrorLogSummaryBarProps {
  logs: AdminErrorLog[];
}

export function ErrorLogSummaryBar({ logs }: ErrorLogSummaryBarProps) {
  const active = logs.filter((l) => !l.dismissed);
  const critical = active.filter((l) => l.severity === "critical").length;
  const errors = active.filter((l) => l.severity === "error").length;
  const warnings = active.filter((l) => l.severity === "warning").length;
  const infos = active.filter((l) => l.severity === "info").length;
  const dismissed = logs.filter((l) => l.dismissed).length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
      {/* Hero: Total Active */}
      <div className="col-span-2 md:col-span-1 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white shadow-md relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
            Active Alerts
          </span>
          {active.length > 0 ? (
            <span className="h-2 w-2 rounded-full bg-red-400 animate-ping" />
          ) : (
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          )}
        </div>
        <p className="mt-2 text-3xl font-black tracking-tight">{active.length}</p>
        <p className="mt-0.5 text-[11px] text-slate-400">
          {active.length === 0 ? "System is clean" : "Needs attention"}
        </p>
      </div>

      {/* Critical */}
      <div className="rounded-2xl bg-white border border-red-200/80 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Critical
          </span>
          <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
        </div>
        <p className="mt-2 text-2xl font-black text-red-700">{critical}</p>
        <p className="mt-0.5 text-[11px] text-red-500 font-medium">
          {critical > 0 ? "Immediate action" : "No critical issues"}
        </p>
      </div>

      {/* Errors */}
      <div className="rounded-2xl bg-white border border-orange-200/80 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Errors
          </span>
          <AlertCircle className="w-3.5 h-3.5 text-orange-500" />
        </div>
        <p className="mt-2 text-2xl font-black text-orange-700">{errors}</p>
        <p className="mt-0.5 text-[11px] text-orange-500 font-medium">
          {errors > 0 ? "API / validation" : "None"}
        </p>
      </div>

      {/* Warnings */}
      <div className="rounded-2xl bg-white border border-amber-200/80 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Warnings
          </span>
          <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
        </div>
        <p className="mt-2 text-2xl font-black text-amber-700">{warnings}</p>
        <p className="mt-0.5 text-[11px] text-amber-500 font-medium">
          {warnings > 0 ? "Partial / soft issues" : "None"}
        </p>
      </div>

      {/* Info + Dismissed */}
      <div className="col-span-2 md:col-span-3 lg:col-span-1 rounded-2xl bg-white border border-slate-200/90 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Info / Dismissed
          </span>
          <CheckCircle2 className="w-3.5 h-3.5 text-slate-400" />
        </div>
        <p className="mt-2 text-2xl font-black text-slate-700">
          {infos + dismissed}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-400 font-medium">
          {infos} info · {dismissed} dismissed
        </p>
      </div>
    </div>
  );
}
