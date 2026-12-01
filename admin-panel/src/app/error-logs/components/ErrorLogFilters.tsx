"use client";

import React from "react";
import { Search, X, RefreshCw, Trash2 } from "lucide-react";
import type { ErrorLogSeverity } from "@/services/errorLogs.service";

export type ResolvedFilter = "unresolved" | "resolved" | "all";

interface ErrorLogFiltersProps {
  search: string;
  onSearchChange: (v: string) => void;
  severityFilter: ErrorLogSeverity | "";
  onSeverityChange: (v: ErrorLogSeverity | "") => void;
  methodFilter: string;
  onMethodChange: (v: string) => void;
  resolvedFilter: ResolvedFilter;
  onResolvedFilterChange: (v: ResolvedFilter) => void;
  loading: boolean;
  clearing: boolean;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
  onRefresh: () => void;
  onClearResolved: () => void;
}

const SEVERITIES: Array<{ label: string; value: ErrorLogSeverity | "" }> = [
  { label: "All", value: "" },
  { label: "CRITICAL", value: "CRITICAL" },
  { label: "ERROR", value: "ERROR" },
  { label: "WARN", value: "WARN" },
];

const METHODS = ["", "GET", "POST", "PATCH", "DELETE"];

export function ErrorLogFilters({
  search,
  onSearchChange,
  severityFilter,
  onSeverityChange,
  methodFilter,
  onMethodChange,
  resolvedFilter,
  onResolvedFilterChange,
  loading,
  clearing,
  hasActiveFilters,
  onResetFilters,
  onRefresh,
  onClearResolved,
}: ErrorLogFiltersProps) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-xs space-y-3">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative w-full lg:w-80 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search errorId (ERR-...), path, message, errorCode..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-9 py-2 text-xs font-mono text-slate-900 placeholder:text-slate-400 outline-none focus:border-slate-900 focus:bg-white transition-all"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Severity Pills */}
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 gap-0.5">
            {SEVERITIES.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => onSeverityChange(s.value)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono transition-all cursor-pointer ${
                  severityFilter === s.value
                    ? s.value === "CRITICAL"
                      ? "bg-red-600 text-white shadow-xs"
                      : s.value === "ERROR"
                        ? "bg-orange-500 text-white shadow-xs"
                        : s.value === "WARN"
                          ? "bg-amber-500 text-white shadow-xs"
                          : "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Method Filter */}
          <select
            aria-label="Filter by HTTP method"
            value={methodFilter}
            onChange={(e) => onMethodChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-mono font-bold text-slate-700 outline-none focus:border-slate-900 cursor-pointer shadow-2xs"
          >
            {METHODS.map((m) => (
              <option key={m || "ALL"} value={m}>
                {m ? m : "All Methods"}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            aria-label="Filter by resolved status"
            value={resolvedFilter}
            onChange={(e) => onResolvedFilterChange(e.target.value as ResolvedFilter)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-slate-900 cursor-pointer shadow-2xs"
          >
            <option value="unresolved">Unresolved</option>
            <option value="resolved">Resolved</option>
            <option value="all">All Status</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 px-3 py-2 text-xs font-bold text-slate-600 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          {/* Refresh */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer disabled:opacity-50"
            title="Refresh logs"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin text-slate-900" : ""}`} />
            <span>Refresh</span>
          </button>

          {/* Clear Resolved */}
          <button
            type="button"
            onClick={onClearResolved}
            disabled={clearing || loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-2 text-xs font-bold text-red-700 transition-colors cursor-pointer disabled:opacity-50"
            title="Delete all resolved error logs from database"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{clearing ? "Clearing..." : "Clear Resolved"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
