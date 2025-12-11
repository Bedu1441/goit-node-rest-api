// app.js
import "dotenv/config";

import express from "express";
import morgan from "morgan";
import cors from "cors";

import contactsRouter from "./routes/contactsRouter.js";
import authRouter from "./routes/authRouter.js"; // 👈 ДОДАЛИ

const app = express();

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());

// 👇 Спочатку роут для авторизації
app.use("/api/auth", authRouter);

// 👇 Потім роут для контактів
app.use("/api/contacts", contactsRouter);

// 404 – якщо маршрут не знайдено
app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Обробка помилок
app.use((err, req, res, next) => {
  const { status = 500, message = "Server error" } = err;
  res.status(status).json({ message });
});

app.listen(3000, () => {
  console.log("Server is running. Use our API on port: 3000");
});
