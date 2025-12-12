// schemas/authSchemas.js
import Joi from "joi";

// Схема для реєстрації
export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

// Схема для логіну
export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

// Схема для оновлення subscription
export const subscriptionSchema = Joi.object({
  subscription: Joi.string()
    .valid("starter", "pro", "business")
    .required(),
});

// 🔹 Схема для POST /auth/verify (тільки email)
export const emailVerifySchema = Joi.object({
  email: Joi.string().email().required().messages({
    "any.required": "missing required field email",
    "string.email": "invalid email format",
  }),
});
