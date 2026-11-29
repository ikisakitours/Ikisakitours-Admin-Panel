"use client";

import { useState, useMemo, useCallback } from "react";
import { RefreshCw, Bug } from "lucide-react";

import { ErrorLogSummaryBar } from "./components/ErrorLogSummaryBar";
import { ErrorLogFilters, type DismissFilter } from "./components/ErrorLogFilters";
import { ErrorLogTable, type SortKey, type SortDir } from "./components/ErrorLogTable";
import { ErrorDetailModal } from "./components/ErrorDetailModal";
import {
  mockErrorLogs,
  type AdminErrorLog,
  type ErrorSeverity,
  type ErrorSource,
} from "./data/errorLogMockData";

// ─── Severity sort order ──────────────────────────────────────────────────────
const SEVERITY_ORDER: Record<ErrorSeverity, number> = {
  critical: 0,
  error: 1,
  warning: 2,
  info: 3,
};

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO CONNECT TO REAL DATA:
//   Replace `mockErrorLogs` initial state with a fetch from your API.
//   Or add a useEffect that calls your API and sets `setLogs(realData)`.
// ─────────────────────────────────────────────────────────────────────────────

export default function ErrorLogsPage() {
  // ── Data state ───────────────────────────────────────────────────────────
  const [logs, setLogs] = useState<AdminErrorLog[]>(mockErrorLogs);
  const [selectedLog, setSelectedLog] = useState<AdminErrorLog | null>(null);

  // ── Filter state ─────────────────────────────────────────────────────────
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState<ErrorSeverity | "all">("all");
  const [sourceFilter, setSourceFilter] = useState<ErrorSource | "all">("all");
  const [dismissFilter, setDismissFilter] = useState<DismissFilter>("active");

  // ── Sort state ───────────────────────────────────────────────────────────
  const [sortKey, setSortKey] = useState<SortKey>("timestamp");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  // ── Actions ──────────────────────────────────────────────────────────────
  const handleDismiss = useCallback((id: string) => {
    setLogs((prev) => prev.map((l) => (l.id === id ? { ...l, dismissed: true } : l)));
  }, []);

  const handleDismissAll = useCallback(() => {
    setLogs((prev) => prev.map((l) => ({ ...l, dismissed: true })));
  }, []);

  const handleSort = useCallback(
    (key: SortKey) => {
      if (sortKey === key) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
      } else {
        setSortKey(key);
        setSortDir("desc");
      }
    },
    [sortKey]
  );

  const hasActiveFilters =
    search.trim() !== "" ||
    severityFilter !== "all" ||
    sourceFilter !== "all" ||
    dismissFilter !== "active";

  const handleResetFilters = useCallback(() => {
    setSearch("");
    setSeverityFilter("all");
    setSourceFilter("all");
    setDismissFilter("active");
  }, []);

  // ── Derived data ──────────────────────────────────────────────────────────
  const uniqueSources = useMemo(
    () => [...new Set(logs.map((l) => l.source))],
    [logs]
  );

  const filteredLogs = useMemo(() => {
    let result = [...logs];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.message.toLowerCase().includes(q) ||
          l.source.toLowerCase().includes(q) ||
          l.endpoint?.toLowerCase().includes(q) ||
          String(l.statusCode).includes(q)
      );
    }

    if (severityFilter !== "all") result = result.filter((l) => l.severity === severityFilter);
    if (sourceFilter !== "all") result = result.filter((l) => l.source === sourceFilter);

    if (dismissFilter === "active") result = result.filter((l) => !l.dismissed);
    else if (dismissFilter === "dismissed") result = result.filter((l) => l.dismissed);

    result.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "timestamp") {
        cmp = new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      } else if (sortKey === "severity") {
        cmp = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
      } else if (sortKey === "source") {
        cmp = a.source.localeCompare(b.source);
      } else if (sortKey === "statusCode") {
        cmp = (a.statusCode ?? 0) - (b.statusCode ?? 0);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [logs, search, severityFilter, sourceFilter, dismissFilter, sortKey, sortDir]);

  const totalActive = logs.filter((l) => !l.dismissed).length;
  const totalDismissed = logs.filter((l) => l.dismissed).length;

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50/50 py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* ── Page Header (matches managepackages pattern) ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Bug className="w-6 h-6 text-red-500" />
              Error Log Monitor
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Backend API errors, validation failures, upload issues and frontend exceptions.
              Click any row or the{" "}
              <span className="font-semibold text-slate-700">↗</span> icon to inspect the full
              error including raw backend response.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            

            {/* Reset to mock button */}
            <button
              type="button"
              onClick={() => setLogs(mockErrorLogs)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
              title="Reset to mock data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>

        {/* ── KPI Summary Bar ── */}
        <ErrorLogSummaryBar logs={logs} />

        {/* ── Filters ── */}
        <ErrorLogFilters
          search={search}
          onSearchChange={setSearch}
          severityFilter={severityFilter}
          onSeverityChange={setSeverityFilter}
          sourceFilter={sourceFilter}
          onSourceChange={setSourceFilter}
          dismissFilter={dismissFilter}
          onDismissFilterChange={setDismissFilter}
          uniqueSources={uniqueSources}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
          onDismissAll={handleDismissAll}
          totalActive={totalActive}
        />

        {/* ── Log Table ── */}
        <ErrorLogTable
          logs={filteredLogs}
          total={logs.length}
          dismissed={totalDismissed}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={handleSort}
          onDismiss={handleDismiss}
          onOpenDetail={setSelectedLog}
        />

      </div>

      {/* ── Error Detail Modal ── */}
      {selectedLog && (
        <ErrorDetailModal
          log={selectedLog}
          onClose={() => setSelectedLog(null)}
          onDismiss={handleDismiss}
        />
      )}
    </div>
  );
}
