"use client";

import React from "react";
import { AlertCircle, Clock, Layers, ShieldAlert } from "lucide-react";
import type { ErrorLogStats } from "@/services/errorLogs.service";

interface ErrorLogSummaryBarProps {
  stats: ErrorLogStats;
  loading?: boolean;
}

export function ErrorLogSummaryBar({ stats, loading = false }: ErrorLogSummaryBarProps) {
  const fmt = (n: number) => (loading ? "—" : n.toLocaleString());

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
      {/* 1. Total Errors */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 p-4 text-white shadow-md border border-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Total Errors
          </span>
          <Layers className="w-3.5 h-3.5 text-slate-400" />
        </div>
        <p className="mt-2 text-3xl font-black font-mono tracking-tight">{fmt(stats.total)}</p>
        <p className="mt-0.5 text-[11px] text-slate-400">Persisted in PostgreSQL</p>
      </div>

      {/* 2. Unresolved */}
      <div className="rounded-2xl bg-white border border-orange-200/80 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Unresolved
          </span>
          <AlertCircle className="w-3.5 h-3.5 text-orange-500" />
        </div>
        <p className="mt-2 text-3xl font-black font-mono text-orange-700">{fmt(stats.unresolved)}</p>
        <p className="mt-0.5 text-[11px] text-orange-600 font-medium">
          {stats.unresolved > 0 ? "Needs developer review" : "All issues resolved"}
        </p>
      </div>

      {/* 3. Critical Unresolved */}
      <div className="rounded-2xl bg-white border border-red-200/80 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Critical Unresolved
          </span>
          <div className="flex items-center gap-1.5">
            {stats.criticalUnresolved > 0 && (
              <span className="h-2 w-2 rounded-full bg-red-500 animate-ping" />
            )}
            <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
          </div>
        </div>
        <p className="mt-2 text-3xl font-black font-mono text-red-700">
          {fmt(stats.criticalUnresolved)}
        </p>
        <p className="mt-0.5 text-[11px] text-red-600 font-medium">
          {stats.criticalUnresolved > 0 ? "Immediate attention" : "Zero critical open"}
        </p>
      </div>

      {/* 4. Last 24h */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Last 24h
          </span>
          <Clock className="w-3.5 h-3.5 text-indigo-500" />
        </div>
        <p className="mt-2 text-3xl font-black font-mono text-slate-900">{fmt(stats.last24h)}</p>
        <p className="mt-0.5 text-[11px] text-slate-500 font-medium">Rolling 24-hour window</p>
      </div>
    </div>
  );
}
