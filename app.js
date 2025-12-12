// app.js
import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";

import contactsRouter from "./routes/contactsRouter.js";
import authRouter from "./routes/authRouter.js";
import sequelize from "./db.js";

const app = express();

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());

// Роути авторизації / реєстрації
app.use("/api/auth", authRouter);

// Роути контактів
app.use("/api/contacts", contactsRouter);

// 404 для всіх інших маршрутів
app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Загальна обробка помилок
app.use((err, req, res, next) => {
  console.error("ERROR:", err);

  const status = err.status || 500;
  const message = err.message || "Server error";

  res.status(status).json({ message });
});

// Підключення до БД і запуск сервера
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connection established");

    // 🔴 ВАЖЛИВО: автоматично оновлюємо структуру таблиць
    await sequelize.sync({ alter: true });
    console.log("Database synchronized");

    app.listen(process.env.PORT || 3000, () => {
      console.log(
        `Server is running. Use our API on port: ${process.env.PORT || 3000}`
      );
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
