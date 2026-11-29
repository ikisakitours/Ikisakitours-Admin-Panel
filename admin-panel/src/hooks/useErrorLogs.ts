"use client";

import { useState, useEffect } from "react";
import { errorLogStore } from "@/lib/errorLogStore";
import { AdminErrorLog } from "@/app/error-logs/data/errorLogMockData";

/**
 * Subscribe to the global error log store reactively.
 * Re-renders when any error is pushed or dismissed.
 *
 * Usage:
 *   const { activeLogs, criticalCount, totalActive } = useErrorLogs();
 */
export function useErrorLogs() {
  const [logs, setLogs] = useState<AdminErrorLog[]>(() => errorLogStore.getAll());

  useEffect(() => {
    // Subscribe to store updates
    const unsubscribe = errorLogStore.subscribe((updated) => {
      setLogs([...updated]);
    });
    // Sync on mount in case logs were added before the hook mounted
    setLogs(errorLogStore.getAll());
    return unsubscribe;
  }, []);

  const activeLogs = logs.filter((l) => !l.dismissed);
  const criticalCount = activeLogs.filter((l) => l.severity === "critical").length;
  const errorCount = activeLogs.filter((l) => l.severity === "error").length;
  const warningCount = activeLogs.filter((l) => l.severity === "warning").length;
  const totalActive = activeLogs.length;

  return {
    logs,
    activeLogs,
    criticalCount,
    errorCount,
    warningCount,
    totalActive,
  };
}
