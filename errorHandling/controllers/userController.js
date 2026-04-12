// controllers/userController.js
//
// Controllers are clean and focused — no try/catch boilerplate needed.
// catchAsync forwards any thrown error or rejected promise to errorHandler.js.
//
// Error throwing rules:
//   - Throw AppError subclasses for operational problems (bad input, not found).
//   - Let unexpected errors (DB crashes, type errors) bubble up as-is —
//     the error handler marks them non-operational and hides the details.

import catchAsync from "../middlewares/catchAsync.js";
import { NotFoundError, ValidationError } from "../errors/AppError.js";
import * as User from "../models/userModel.js";

// GET /users
export const getAllUsers = catchAsync(async (req, res) => {
  const users = await User.findAll();
  res.status(200).json({ status: "success", data: users });
});

// GET /users/:id
export const getUserById = catchAsync(async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) throw new ValidationError("ID must be a number");

  const user = await User.findById(id);

  if (!user) throw new NotFoundError("User");

  res.status(200).json({ status: "success", data: user });
});

// POST /users
export const createUser = catchAsync(async (req, res) => {
  const { name, role } = req.body;

  if (!name) throw new ValidationError("Name is required");
  if (!role) throw new ValidationError("Role is required");

  const allowedRoles = ["admin", "user"];
  if (!allowedRoles.includes(role)) {
    throw new ValidationError(`Role must be one of: ${allowedRoles.join(", ")}`);
  }

  const user = await User.create({ name, role });
  res.status(201).json({ status: "success", data: user });
});

// DELETE /users/:id
export const deleteUser = catchAsync(async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) throw new ValidationError("ID must be a number");

  const deleted = await User.remove(id);

  if (!deleted) throw new NotFoundError("User");

  res.status(204).send();
});
