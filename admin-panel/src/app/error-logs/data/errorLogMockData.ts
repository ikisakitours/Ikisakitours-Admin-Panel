// ─────────────────────────────────────────────────────────────────────────────
// Admin Error Log — Types & Mock Data
// ─────────────────────────────────────────────────────────────────────────────
// HOW TO SWAP TO REAL DATA:
//   1. Replace `mockErrorLogs` with a fetch from your API endpoint.
//   2. Keep the `AdminErrorLog` type identical — the UI reads from it directly.
//   3. The ErrorLogStore singleton captures live errors automatically via
//      `errorLogStore.push(...)` calls placed in your service catch blocks.
// ─────────────────────────────────────────────────────────────────────────────

export type ErrorSeverity = "critical" | "error" | "warning" | "info";

export type ErrorSource =
  | "package-service"
  | "blog-service"
  | "destination-service"
  | "auth-service"
  | "upload-service"
  | "booking-service"
  | "staff-service"
  | "unknown";

export interface AdminErrorLog {
  /** Unique log entry ID */
  id: string;
  /** ISO timestamp when the error was first captured */
  timestamp: string;
  /** Severity level */
  severity: ErrorSeverity;
  /** Short one-line summary shown in the table */
  title: string;
  /** Full error message (from backend or JS) */
  message: string;
  /** Which frontend service / module triggered the error */
  source: ErrorSource;
  /** HTTP method + path, e.g. POST /api/addpackages */
  endpoint?: string;
  /** HTTP status code from backend, e.g. 400, 500 */
  statusCode?: number;
  /** Raw backend response body (JSON stringified for display) */
  rawResponse?: string;
  /** Stack trace (JS errors only) */
  stack?: string;
  /** Was the error dismissed by the admin? */
  dismissed: boolean;
  /** Number of times this exact error has been seen (deduplication count) */
  count: number;
  /** Optional context metadata */
  context?: Record<string, string | number | boolean>;
}

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA  (replace with real API fetch when backend endpoint is ready)
// ─────────────────────────────────────────────────────────────────────────────
export const mockErrorLogs: AdminErrorLog[] = [
  {
    id: "err_001",
    timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString(), // 3 min ago
    severity: "critical",
    title: "Package creation failed — Duplicate slug",
    message:
      'DrizzleQueryError: duplicate key value violates unique constraint "packages_slug_unique". Detail: Key (slug)=(sigiriya-kandy-ella-coastal-odyssey) already exists.',
    source: "package-service",
    endpoint: "POST /api/addpackages",
    statusCode: 500,
    rawResponse: JSON.stringify(
      {
        statusCode: 500,
        message: 'duplicate key value violates unique constraint "packages_slug_unique"',
        error: "Internal Server Error",
      },
      null,
      2
    ),
    dismissed: false,
    count: 3,
    context: {
      slug: "sigiriya-kandy-ella-coastal-odyssey",
      packageType: "multiday",
    },
  },
  {
    id: "err_002",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 min ago
    severity: "error",
    title: "Validation failed — Missing required fields",
    message:
      "ValidationPipe: price must be a positive number; duration.en should not be empty; type must be one of the following values: oneday, multiday",
    source: "package-service",
    endpoint: "POST /api/addpackages",
    statusCode: 400,
    rawResponse: JSON.stringify(
      {
        statusCode: 400,
        message: [
          "price must be a positive number",
          "duration.en should not be empty",
          "type must be one of the following values: oneday, multiday",
        ],
        error: "Bad Request",
      },
      null,
      2
    ),
    dismissed: false,
    count: 1,
    context: { formSection: "BasicInfo" },
  },
  {
    id: "err_003",
    timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(), // 42 min ago
    severity: "error",
    title: "Image upload failed — Cloudflare R2 timeout",
    message:
      "FetchError: network timeout at https://r2.cloudflarestorage.com after 30s. File: gallery-hero.webp (1.4 MB)",
    source: "upload-service",
    endpoint: "PUT /upload/package-images",
    statusCode: 408,
    rawResponse: JSON.stringify({ error: "Request Timeout", retryable: true }, null, 2),
    dismissed: false,
    count: 2,
    context: { fileName: "gallery-hero.webp", fileSizeMb: 1.4 },
  },
  {
    id: "err_004",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hrs ago
    severity: "warning",
    title: "Blog publish — Missing Japanese translation",
    message:
      "Blog article saved with empty Japanese title (title.ja) and description (description.ja). SEO score will be significantly reduced for /ja routes.",
    source: "blog-service",
    endpoint: "POST /api/blogs",
    statusCode: 201,
    dismissed: false,
    count: 1,
    context: { blogSlug: "top-5-waterfalls-sri-lanka", lang: "ja" },
  },
  {
    id: "err_005",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hrs ago
    severity: "critical",
    title: "Authentication failure — Invalid JWT token",
    message:
      "JsonWebTokenError: invalid signature. Admin session may be compromised or token was tampered. User was forcibly logged out.",
    source: "auth-service",
    endpoint: "GET /api/auth/me",
    statusCode: 401,
    rawResponse: JSON.stringify({ statusCode: 401, message: "Unauthorized", error: "invalid signature" }, null, 2),
    dismissed: true,
    count: 1,
    context: { ipAddress: "103.252.xxx.xxx" },
  },
  {
    id: "err_006",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(), // 8 hrs ago
    severity: "error",
    title: "Destination update failed — 404 not found",
    message: "Resource not found: destination with slug 'mirissa-beach-en' does not exist. The record may have been deleted.",
    source: "destination-service",
    endpoint: "PATCH /api/destinations/mirissa-beach-en",
    statusCode: 404,
    rawResponse: JSON.stringify({ statusCode: 404, message: "Destination not found", error: "Not Found" }, null, 2),
    dismissed: false,
    count: 1,
    context: { destinationSlug: "mirissa-beach-en" },
  },
  {
    id: "err_007",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // yesterday
    severity: "info",
    title: "Staff role change logged",
    message:
      "Staff member 'editor_kumari' had role upgraded from CONTENT_EDITOR to SENIOR_EDITOR by SUPER_ADMIN. This is an informational audit log entry.",
    source: "staff-service",
    endpoint: "PATCH /api/staff/editor_kumari/role",
    statusCode: 200,
    dismissed: true,
    count: 1,
    context: { from: "CONTENT_EDITOR", to: "SENIOR_EDITOR", by: "SUPER_ADMIN" },
  },
];
