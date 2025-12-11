// routes/authRouter.js
import express from "express";
import {
  register,
  login,
  logout,
  getCurrent,
  updateSubscription,
} from "../controllers/authController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// Публічні
router.post("/register", register);
router.post("/login", login);

// Захищені
router.post("/logout", auth, logout);
router.get("/current", auth, getCurrent);

// Додаткове завдання
router.patch("/subscription", auth, updateSubscription);

export default router;
