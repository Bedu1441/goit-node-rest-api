// routes/authRouter.js
import express from "express";
import {
  register,
  login,
  logout,
  getCurrent,
  updateSubscription,
  updateAvatar,              // додано updateAvatar
} from "../controllers/authController.js";

import { auth } from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";   // multer middleware

const router = express.Router();

// Публічні маршрути
router.post("/register", register);
router.post("/login", login);

// Захищені маршрути
router.post("/logout", auth, logout);
router.get("/current", auth, getCurrent);

// Оновлення підписки (додаткове)
router.patch("/subscription", auth, updateSubscription);

// 👉 ГОЛОВНЕ — оновлення аватарки
router.patch(
  "/avatars",
  auth,                     // потрібен токен
  upload.single("avatar"),  // приймаємо файл з ключем "avatar"
  updateAvatar              // контролер
);

export default router;
