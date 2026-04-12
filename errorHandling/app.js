// app.js
//
// Express app setup — separated from server.js so it can be imported
// in tests without binding to a port.

import express from "express";
import userRoutes from "./routes/userRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import { NotFoundError } from "./errors/AppError.js";

const app = express();

app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────

app.get("/", (req, res) => {
  res.json({ status: "success", message: "Error handling playground is running" });
});

app.use("/users", userRoutes);

// ─── Unmatched routes ─────────────────────────────────────────────────────────
// Catches any request that didn't match a route above and turns it into a
// proper 404 AppError — then falls through to the error handler below.

app.all("*", (req, res, next) => {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl}`));
});

// ─── Global error handler ─────────────────────────────────────────────────────
// Must be registered LAST — after all routes.

app.use(errorHandler);

export default app;
