export interface BackendErrorWithRef extends Error {
  errorId?: string;
  statusCode?: number;
}

/**
 * Extract human-readable error message and optional `errorId` from a backend JSON payload,
 * and return an Error instance that preserves `errorId` for `formatBackendErrorMessage`.
 */
export function buildBackendError(
  errorData: unknown,
  fallback: string,
  statusCode?: number
): BackendErrorWithRef {
  let message = fallback;
  let errorId: string | undefined;

  if (errorData && typeof errorData === "object") {
    const errObj = errorData as Record<string, unknown>;
    if (Array.isArray(errObj.message) && errObj.message.length > 0) {
      message = errObj.message.join(", ");
    } else if (typeof errObj.message === "string" && errObj.message.trim()) {
      message = errObj.message;
    } else if (typeof errObj.error === "string" && errObj.error.trim()) {
      message = errObj.error;
    }

    if (typeof errObj.errorId === "string" && errObj.errorId.trim()) {
      errorId = errObj.errorId.trim();
    }
  }

  const err = new Error(message) as BackendErrorWithRef;
  if (errorId) err.errorId = errorId;
  if (statusCode !== undefined) err.statusCode = statusCode;
  return err;
}

/**
 * Helper to extract human-readable error messages from NestJS backend responses,
 * error objects, or string exceptions. If an `errorId` is present, appends `(Ref: ERR-...)`.
 */
export function formatBackendErrorMessage(err: unknown): string {
  if (!err) return "An unexpected error occurred.";
  if (typeof err === "string") return err;

  let message = "An unexpected error occurred.";
  let errorId: string | undefined;

  if (err instanceof Error) {
    message = err.message || message;
    const maybeErr = err as BackendErrorWithRef & {
      response?: { data?: Record<string, unknown> };
    };
    if (typeof maybeErr.errorId === "string" && maybeErr.errorId.trim()) {
      errorId = maybeErr.errorId.trim();
    } else if (
      maybeErr.response?.data &&
      typeof maybeErr.response.data.errorId === "string" &&
      maybeErr.response.data.errorId.trim()
    ) {
      errorId = maybeErr.response.data.errorId.trim();
    }
  } else if (typeof err === "object" && err !== null) {
    const errorObj = err as Record<string, unknown>;
    if (Array.isArray(errorObj.message)) {
      message = errorObj.message.join(", ");
    } else if (typeof errorObj.message === "string") {
      message = errorObj.message;
    } else if (typeof errorObj.error === "string") {
      message = errorObj.error;
    }

    if (typeof errorObj.errorId === "string" && errorObj.errorId.trim()) {
      errorId = errorObj.errorId.trim();
    }
  }

  if (errorId && !message.includes(errorId)) {
    return `${message} (Ref: ${errorId})`;
  }

  return message;
}
