// errors/AppError.js
//
// Base class for all operational errors (errors you anticipate and handle).
//
// Operational errors  → user's fault or expected failures (404, 400, 401).
//                       isOperational = true  → safe to send details to client.
//
// Programming errors  → bugs in your code (TypeError, ReferenceError).
//                       isOperational = false → hide internals, send generic message.
//
// The global error handler (middlewares/errorHandler.js) uses this flag
// to decide what to reveal in the response.

export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.status = statusCode >= 500 ? "error" : "fail"; // 4xx → fail, 5xx → error
    this.isOperational = true; // mark as a known, handled error
    Error.captureStackTrace(this, this.constructor);
  }
}

// ─── Subclasses ───────────────────────────────────────────────────────────────
// Use these for specific scenarios so controllers stay readable.
// Add more as your app grows (e.g. AuthError, ForbiddenError, ConflictError).

export class NotFoundError extends AppError {
  constructor(resource = "Resource") {
    super(`${resource} not found`, 404);
  }
}

export class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
  }
}
