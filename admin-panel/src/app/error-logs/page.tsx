"use client";

import { useState, useEffect, useCallback } from "react";
import { AlertTriangle, ShieldAlert, Terminal } from "lucide-react";
import {
  errorLogsService,
  type ErrorLogSeverity,
  type ErrorLogStats,
  type SystemErrorLog,
} from "@/services/errorLogs.service";
import { formatBackendErrorMessage } from "@/utils/errorHelper";
import { AdminToast, type AdminToastState, type ToastVariant } from "@/components/AdminToast";
import { ErrorLogSummaryBar } from "./components/ErrorLogSummaryBar";
import { ErrorLogFilters, type ResolvedFilter } from "./components/ErrorLogFilters";
import { ErrorLogTable } from "./components/ErrorLogTable";
import { ErrorDetailModal } from "./components/ErrorDetailModal";

const DEFAULT_STATS: ErrorLogStats = {
  total: 0,
  unresolved: 0,
  criticalUnresolved: 0,
  last24h: 0,
};

const PAGE_LIMIT = 25;

export default function ErrorLogsPage() {
  const [logs, setLogs] = useState<SystemErrorLog[]>([]);
  const [stats, setStats] = useState<ErrorLogStats>(DEFAULT_STATS);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState<ErrorLogSeverity | "">("");
  const [methodFilter, setMethodFilter] = useState("");
  const [resolvedFilter, setResolvedFilter] = useState<ResolvedFilter>("unresolved");

  // Detail inspector modal
  const [selectedLog, setSelectedLog] = useState<SystemErrorLog | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [updatingResolve, setUpdatingResolve] = useState(false);

  // Toast
  const [toast, setToast] = useState<AdminToastState | null>(null);
  const notify = useCallback((message: string, variant: ToastVariant = "info") => {
    setToast({ id: Date.now(), message, variant });
  }, []);

  // Debounce search query (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchLogs = useCallback(async () => {
    try {
      setLoading(true);
      setListError(null);

      const resolvedParam =
        resolvedFilter === "all" ? "all" : resolvedFilter === "resolved" ? true : false;

      const res = await errorLogsService.getErrorLogs({
        page,
        limit: PAGE_LIMIT,
        severity: severityFilter,
        method: methodFilter,
        resolved: resolvedParam,
        search: debouncedSearch,
      });

      setLogs(res.data || []);
      setTotal(res.total || 0);
      setHasMore(Boolean(res.hasMore));
      setStats(res.stats || DEFAULT_STATS);
    } catch (err) {
      const msg = formatBackendErrorMessage(err);
      setListError(msg);
      notify(msg, "error");
    } finally {
      setLoading(false);
    }
  }, [page, severityFilter, methodFilter, resolvedFilter, debouncedSearch, notify]);

  useEffect(() => {
    queueMicrotask(() => {
      void fetchLogs();
    });
  }, [fetchLogs]);

  const handleSelectLog = async (log: SystemErrorLog) => {
    setSelectedLog(log);
    try {
      setLoadingDetail(true);
      const fresh = await errorLogsService.getErrorLogById(log.id);
      if (fresh && fresh.id) {
        setSelectedLog(fresh);
      }
    } catch {
      // Keep row data cleanly if detail request fails
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleToggleResolve = async (id: string, resolved: boolean) => {
    try {
      setUpdatingResolve(true);
      const updated = await errorLogsService.toggleResolveErrorLog(id, resolved);
      setSelectedLog(updated);
      notify(
        resolved
          ? `Marked ${updated.errorId} as resolved.`
          : `Reopened ${updated.errorId}.`,
        resolved ? "success" : "info"
      );
      await fetchLogs();
    } catch (err) {
      notify(formatBackendErrorMessage(err), "error");
    } finally {
      setUpdatingResolve(false);
    }
  };

  const handleClearResolved = async () => {
    if (!window.confirm("Permanently delete all resolved error logs from PostgreSQL?")) {
      return;
    }
    try {
      setClearing(true);
      const res = await errorLogsService.clearErrorLogs(true);
      notify(res.message || "Cleared resolved error logs.", "success");
      setPage(1);
      await fetchLogs();
    } catch (err) {
      notify(formatBackendErrorMessage(err), "error");
    } finally {
      setClearing(false);
    }
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    severityFilter !== "" ||
    methodFilter !== "" ||
    resolvedFilter !== "unresolved";

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setSeverityFilter("");
    setMethodFilter("");
    setResolvedFilter("unresolved");
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 py-6 px-4 sm:px-6">
      <AdminToast toast={toast} onDismiss={() => setToast(null)} />

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-950 text-emerald-400 font-mono text-[10px] font-bold uppercase tracking-wider">
                <ShieldAlert className="w-3 h-3" />
                SUPER_ADMIN ONLY
              </span>
              <span className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                system_error_logs · PostgreSQL
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Terminal className="w-6 h-6 text-slate-900" />
              Developer Error Logs
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Centralized runtime exception stream captured by <code className="font-mono text-slate-700">AllExceptionsFilter</code>. Click any row to inspect stack traces, request payloads, and user context.
            </p>
          </div>
        </div>

        {/* Summary Stats Bar */}
        <ErrorLogSummaryBar stats={stats} loading={loading && logs.length === 0} />

        {/* Filter Bar */}
        <ErrorLogFilters
          search={search}
          onSearchChange={setSearch}
          severityFilter={severityFilter}
          onSeverityChange={(v) => {
            setSeverityFilter(v);
            setPage(1);
          }}
          methodFilter={methodFilter}
          onMethodChange={(v) => {
            setMethodFilter(v);
            setPage(1);
          }}
          resolvedFilter={resolvedFilter}
          onResolvedFilterChange={(v) => {
            setResolvedFilter(v);
            setPage(1);
          }}
          loading={loading}
          clearing={clearing}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
          onRefresh={() => void fetchLogs()}
          onClearResolved={() => void handleClearResolved()}
        />

        {/* Error Banner or Log Table */}
        {listError ? (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-8 text-center space-y-3">
            <AlertTriangle className="w-8 h-8 text-red-500 mx-auto" />
            <p className="text-sm font-bold text-red-800">{listError}</p>
            <button
              type="button"
              onClick={() => void fetchLogs()}
              className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : (
          <ErrorLogTable
            logs={logs}
            loading={loading}
            total={total}
            page={page}
            limit={PAGE_LIMIT}
            hasMore={hasMore}
            onPageChange={setPage}
            onSelectLog={(log) => void handleSelectLog(log)}
          />
        )}
      </div>

      {/* Technical Inspector Modal */}
      {selectedLog && (
        <ErrorDetailModal
          log={selectedLog}
          loadingDetail={loadingDetail}
          updatingResolve={updatingResolve}
          onClose={() => setSelectedLog(null)}
          onToggleResolve={(id, resolved) => void handleToggleResolve(id, resolved)}
        />
      )}
    </div>
  );
}
