// routes/authRouter.js
import express from "express";
import {
  register,
  login,
  logout,
  getCurrent,
  updateSubscription,
  verifyEmailByToken,
  resendVerificationEmail,
} from "../controllers/authController.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

// Публічні
router.post("/register", register);
router.post("/login", login);

// Верифікація email по токену (GET /auth/verify/:verificationToken)
router.get("/verify/:verificationToken", verifyEmailByToken);

// Повторна відправка листа (POST /auth/verify)
router.post("/verify", resendVerificationEmail);

// Захищені
router.post("/logout", auth, logout);
router.get("/current", auth, getCurrent);
router.patch("/subscription", auth, updateSubscription);

export default router;
