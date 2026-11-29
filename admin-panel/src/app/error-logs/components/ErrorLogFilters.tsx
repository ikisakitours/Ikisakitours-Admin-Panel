"use client";

import React from "react";
import { Search, X, RefreshCw, CheckCircle2 } from "lucide-react";
import type { ErrorSeverity, ErrorSource } from "../data/errorLogMockData";

export type DismissFilter = "active" | "dismissed" | "all";

interface ErrorLogFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  severityFilter: ErrorSeverity | "all";
  onSeverityChange: (v: ErrorSeverity | "all") => void;
  sourceFilter: ErrorSource | "all";
  onSourceChange: (v: ErrorSource | "all") => void;
  dismissFilter: DismissFilter;
  onDismissFilterChange: (v: DismissFilter) => void;
  uniqueSources: ErrorSource[];
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onDismissAll: () => void;
  totalActive: number;
}

export function ErrorLogFilters({
  search,
  onSearchChange,
  severityFilter,
  onSeverityChange,
  sourceFilter,
  onSourceChange,
  dismissFilter,
  onDismissFilterChange,
  uniqueSources,
  hasActiveFilters,
  onResetFilters,
  onDismissAll,
  totalActive,
}: ErrorLogFiltersProps) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
      {/* Row 1: Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, message, endpoint, source or status code…"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-9 py-2 text-xs font-medium text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:bg-white transition-all"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right-side actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Severity pills */}
          {(["all", "critical", "error", "warning", "info"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSeverityChange(s)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer border ${
                severityFilter === s
                  ? s === "critical"
                    ? "bg-red-600 text-white border-red-600 shadow-xs"
                    : s === "error"
                    ? "bg-orange-500 text-white border-orange-500 shadow-xs"
                    : s === "warning"
                    ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                    : s === "info"
                    ? "bg-blue-500 text-white border-blue-500 shadow-xs"
                    : "bg-slate-900 text-white border-slate-900 shadow-xs"
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}

          <span className="h-5 w-px bg-slate-200" />

          {/* Source dropdown */}
          <select
            value={sourceFilter}
            onChange={(e) => onSourceChange(e.target.value as ErrorSource | "all")}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer shadow-2xs"
          >
            <option value="all">All Sources</option>
            {uniqueSources.map((s) => (
              <option key={s} value={s}>
                {s.replace(/-service$/, "")}
              </option>
            ))}
          </select>

          {/* Dismiss filter */}
          <select
            value={dismissFilter}
            onChange={(e) => onDismissFilterChange(e.target.value as DismissFilter)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-emerald-500 cursor-pointer shadow-2xs"
          >
            <option value="active">Active only</option>
            <option value="dismissed">Dismissed only</option>
            <option value="all">Show all</option>
          </select>

          {/* Clear filters */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}

          {/* Dismiss All */}
          {totalActive > 0 && (
            <button
              type="button"
              onClick={onDismissAll}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 hover:bg-red-50 hover:border-red-200 hover:text-red-600 px-3 py-2 text-xs font-bold text-slate-600 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Dismiss All
            </button>
          )}

          {/* Refresh hint */}
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
            title="Reset to initial data"
            onClick={onResetFilters}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
