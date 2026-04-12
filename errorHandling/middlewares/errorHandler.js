// middlewares/errorHandler.js
//
// Central error handling middleware — every error in the app ends up here.
// Must have exactly 4 parameters so Express recognises it as an error handler.
//
// Responsibilities:
//   1. Distinguish operational errors (AppError) from programming bugs
//   2. Send a clean JSON response — never leak stack traces in production
//   3. Log unexpected errors so you can investigate them

// ─── Environment-aware response senders ──────────────────────────────────────

function sendErrorDev(err, res) {
  // In development: expose everything so you can debug fast
  res.status(err.statusCode).json({
    status: err.status,
    error: err.name,
    message: err.message,
    stack: err.stack,
  });
}

function sendErrorProd(err, res) {
  if (err.isOperational) {
    // Operational / anticipated error — safe to tell the client
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  } else {
    // Programming error — hide internals, send a generic message
    console.error("UNEXPECTED ERROR:", err);
    res.status(500).json({
      status: "error",
      message: "Something went wrong. Please try again later.",
    });
  }
}

// ─── Global error handler ─────────────────────────────────────────────────────

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "production") {
    sendErrorProd(err, res);
  } else {
    sendErrorDev(err, res);
  }
};

export default errorHandler;
