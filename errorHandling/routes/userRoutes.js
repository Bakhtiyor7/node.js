// routes/userRoutes.js
//
// Routes only map HTTP verbs + paths to controller functions.
// No logic lives here.

import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  deleteUser,
} from "../controllers/userController.js";

const router = Router();

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.delete("/:id", deleteUser);

export default router;
