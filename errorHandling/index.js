// errorHandling/index.js
//
// Boilerplate for exploring Node.js error handling patterns.
// Each section is a labeled block — add your own examples inside.
// Run with: node errorHandling/index.js

// ─────────────────────────────────────────────
// 1. SYNCHRONOUS ERRORS
//    try/catch works here. Thrown errors are caught immediately.
// ─────────────────────────────────────────────

function synchronousExample() {
  // Add your synchronous error handling examples here
}

synchronousExample();


// ─────────────────────────────────────────────
// 2. ASYNCHRONOUS ERRORS — Callbacks
//    Node.js convention: first argument of callback is the error (err-first pattern).
//    Check `if (err)` before using the result.
// ─────────────────────────────────────────────

function callbackExample() {
  // Add your callback-style error handling examples here
}

callbackExample();


// ─────────────────────────────────────────────
// 3. ASYNCHRONOUS ERRORS — Promises
//    Use .catch() on the promise chain, or wrap in async/await + try/catch.
//    Unhandled promise rejections crash the process in Node.js 15+.
// ─────────────────────────────────────────────

function promiseExample() {
  // Add your Promise-based error handling examples here
}

promiseExample();


// ─────────────────────────────────────────────
// 4. ASYNCHRONOUS ERRORS — Async/Await
//    try/catch works again here because await "unwraps" the rejection.
// ─────────────────────────────────────────────

async function asyncAwaitExample() {
  // Add your async/await error handling examples here
}

asyncAwaitExample();


// ─────────────────────────────────────────────
// 5. CUSTOM ERROR CLASSES
//    Extend the built-in Error class to create domain-specific errors.
//    Useful for distinguishing error types with instanceof checks.
// ─────────────────────────────────────────────

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = this.constructor.name; // "AppError" instead of "Error"
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Add subclasses or usage examples below
function customErrorExample() {
  // Add your custom error examples here
}

customErrorExample();


// ─────────────────────────────────────────────
// 6. GLOBAL / PROCESS-LEVEL ERROR HANDLERS
//    Last resort — catches anything that slipped through.
//    Avoid using these as primary error handling; they're safety nets.
// ─────────────────────────────────────────────

process.on("uncaughtException", (err) => {
  console.error("[uncaughtException]", err);
  // In production you would log + gracefully shut down here
  // process.exit(1);
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("[unhandledRejection]", reason);
  // Same — log and decide whether to crash or recover
});
