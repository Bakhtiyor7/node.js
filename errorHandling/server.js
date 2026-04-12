// server.js
//
// Entry point — binds the app to a port and handles process-level errors.
//
// Run with: node errorHandling/server.js
//
// ─── Routes to test ───────────────────────────────────────────────────────────
//
//   GET    http://localhost:3000/users          → all users
//   GET    http://localhost:3000/users/1        → success
//   GET    http://localhost:3000/users/99       → 404 NotFoundError
//   GET    http://localhost:3000/users/abc      → 400 ValidationError
//   POST   http://localhost:3000/users          → create (body: { name, role })
//   DELETE http://localhost:3000/users/1        → delete
//   GET    http://localhost:3000/anything-else  → 404 unmatched route
//
// ─── curl examples ────────────────────────────────────────────────────────────
//
//   curl http://localhost:3000/users
//   curl http://localhost:3000/users/99
//   curl -X POST http://localhost:3000/users \
//        -H "Content-Type: application/json" \
//        -d '{"name":"Charlie","role":"user"}'
//   curl -X DELETE http://localhost:3000/users/1

import app from "./app.js";

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

// ─────────────────────────────────────────────
// PROCESS-LEVEL ERROR HANDLERS
//
// These are safety nets — not a substitute for handling errors at the source.
//
// unhandledRejection  → a Promise was rejected and nothing caught it
// uncaughtException   → a synchronous throw was never caught
//
// Best practice: log the error, attempt a graceful shutdown, then exit.
// Leaving the process alive after an uncaughtException is unsafe because
// the app may be in an inconsistent state.
// ─────────────────────────────────────────────

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION — shutting down...");
  console.error(err.name, err.message);
  // Give the server time to finish in-flight requests before exiting
  server.close(() => process.exit(1));
});

process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION — shutting down...");
  console.error(err.name, err.message);
  // uncaughtException leaves the process in an undefined state — exit immediately
  process.exit(1);
});
