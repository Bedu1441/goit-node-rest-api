// controllers/authController.js
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

import User from "../models/user.js";
import {
  registerSchema,
  loginSchema,
  subscriptionSchema,
  emailVerifySchema,
} from "../schemas/authSchemas.js";
import { sendVerificationEmail } from "../services/emailService.js";

const { JWT_SECRET = "default_secret" } = process.env;

// ===========================
//        REGISTER
// POST /api/auth/register
// ===========================
export const register = async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const { email, password } = value;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Генеруємо токен для верифікації email
    const verificationToken = uuidv4();

    const newUser = await User.create({
      email,
      password: hashedPassword,
      subscription: "starter",
      token: null,
      avatarURL: null,
      verify: false,
      verificationToken,
    });

    // Пробуємо відправити лист з посиланням
    try {
      await sendVerificationEmail(email, verificationToken);
    } catch (mailError) {
      console.log("Email send error:", mailError.message);
      // Для ДЗ достатньо просто залогувати помилку
    }

    // Для зручності тестування ПОВЕРТАЄМО verificationToken
    return res.status(201).json({
      user: {
        email: newUser.email,
        subscription: newUser.subscription,
      },
      verificationToken,
    });
  } catch (err) {
    next(err);
  }
};

// ===========================
//          LOGIN
// POST /api/auth/login
// ===========================
export const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const { email, password } = value;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(401).json({ message: "Email or password is wrong" });
    }

    const passwordCompare = await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
      return res.status(401).json({ message: "Email or password is wrong" });
    }

    // Забороняємо логін, якщо email не верифікований
    if (!user.verify) {
      return res.status(401).json({ message: "Email is not verified" });
    }

    const payload = { id: user.id };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });

    user.token = token;
    await user.save();

    return res.json({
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

// ===========================
//          LOGOUT
// POST /api/auth/logout
// ===========================
export const logout = async (req, res, next) => {
  try {
    const { user } = req; // user додає middleware auth

    const dbUser = await User.findByPk(user.id);
    if (!dbUser) {
      return res.status(401).json({ message: "Not authorized" });
    }

    dbUser.token = null;
    await dbUser.save();

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};

// ===========================
//        GET CURRENT
// GET /api/auth/current
// ===========================
export const getCurrent = async (req, res, next) => {
  try {
    const { user } = req;

    return res.json({
      email: user.email,
      subscription: user.subscription,
    });
  } catch (err) {
    next(err);
  }
};

// ===========================
//   UPDATE SUBSCRIPTION
// PATCH /api/auth/subscription
// ===========================
export const updateSubscription = async (req, res, next) => {
  try {
    const { error, value } = subscriptionSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const { subscription } = value;
    const { user } = req;

    const dbUser = await User.findByPk(user.id);
    if (!dbUser) {
      return res.status(401).json({ message: "Not authorized" });
    }

    dbUser.subscription = subscription;
    await dbUser.save();

    return res.json({
      email: dbUser.email,
      subscription: dbUser.subscription,
    });
  } catch (err) {
    next(err);
  }
};

// ===========================
//   EMAIL VERIFY BY TOKEN
// GET /api/auth/verify/:verificationToken
// ===========================
export const verifyEmailByToken = async (req, res, next) => {
  try {
    const { verificationToken } = req.params;

    const user = await User.findOne({ where: { verificationToken } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.verify = true;
    user.verificationToken = null;
    await user.save();

    return res.status(200).json({ message: "Verification successful" });
  } catch (err) {
    next(err);
  }
};

// ===========================
//   RESEND VERIFICATION MAIL
// POST /api/auth/verify
// ===========================
export const resendVerificationEmail = async (req, res, next) => {
  try {
    const { error, value } = emailVerifySchema.validate(req.body);

    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const { email } = value;

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.verify) {
      return res
        .status(400)
        .json({ message: "Verification has already been passed" });
    }

    let { verificationToken } = user;
    if (!verificationToken) {
      verificationToken = uuidv4();
      user.verificationToken = verificationToken;
      await user.save();
    }

    try {
      await sendVerificationEmail(email, verificationToken);
    } catch (mailError) {
      console.log("Email resend error:", mailError.message);
    }

    return res.status(200).json({ message: "Verification email sent" });
  } catch (err) {
    next(err);
  }
};
