// controllers/authController.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import gravatar from "gravatar";
import fs from "fs/promises";
import path from "path";

import User from "../models/user.js";
import {
  registerSchema,
  loginSchema,
  subscriptionSchema,
} from "../schemas/authSchemas.js";

const avatarsDir = path.join(process.cwd(), "public", "avatars");

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    const { email, password } = value;

    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(409).json({
        message: "Email in use",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Генеруємо URL аватара через gravatar
    const avatarURL = gravatar.url(email, {
      s: "250",        // розмір
      d: "mp",         // дефолтний силует ("mystery person")
      protocol: "https",
    });

    const newUser = await User.create({
      email,
      password: hashedPassword,
      avatarURL,
    });

    return res.status(201).json({
      user: {
        email: newUser.email,
        subscription: newUser.subscription,
        avatarURL: newUser.avatarURL,
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    const { email, password } = value;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({
        message: "Email or password is wrong",
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Email or password is wrong",
      });
    }

    console.log("JWT_SECRET = ", process.env.JWT_SECRET);

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    user.token = token;
    await user.save();

    return res.status(200).json({
      token,
      user: {
        email: user.email,
        subscription: user.subscription,
      },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/logout
export const logout = async (req, res, next) => {
  try {
    const user = req.user;

    user.token = null;
    await user.save();

    return res.status(204).end();
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/current
export const getCurrent = async (req, res, next) => {
  try {
    const { email, subscription } = req.user;

    return res.status(200).json({ email, subscription });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/auth/subscription  (додаткове завдання)
export const updateSubscription = async (req, res, next) => {
  try {
    const { error, value } = subscriptionSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    const { subscription } = value;

    req.user.subscription = subscription;
    await req.user.save();

    return res.status(200).json({
      email: req.user.email,
      subscription: req.user.subscription,
    });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/auth/avatars
export const updateAvatar = async (req, res, next) => {
  try {
    // Якщо middleware authenticate не встановив користувача
    if (!req.user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Якщо файл не було надіслано
    if (!req.file) {
      return res.status(400).json({ message: "Avatar file is required" });
    }

    const { path: tempUpload, originalname } = req.file;
    const ext = path.extname(originalname);      // .jpg / .png / ...
    const fileName = `${req.user.id}${ext}`;     // унікальне ім'я: id користувача + розширення
    const resultPath = path.join(avatarsDir, fileName);

    // Переносимо файл з temp у public/avatars
    await fs.rename(tempUpload, resultPath);

    const avatarURL = `/avatars/${fileName}`;

    // Оновлюємо поле avatarURL у БД
    req.user.avatarURL = avatarURL;
    await req.user.save();

    return res.status(200).json({ avatarURL });
  } catch (err) {
    // Якщо сталася помилка після завантаження файлу — пробуємо видалити тимчасовий файл
    if (req.file?.path) {
      await fs.unlink(req.file.path).catch(() => {});
    }
    next(err);
  }
};
