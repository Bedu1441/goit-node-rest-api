// middlewares/auth.js
import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const auth = async (req, res, next) => {
  try {
    const { authorization = "" } = req.headers;
    const [bearer, token] = authorization.split(" ");

    // немає заголовка або неправильний формат
    if (bearer !== "Bearer" || !token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    let payload;
    try {
      // розкодовуємо токен
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // шукаємо користувача за id з токена
    const user = await User.findByPk(payload.id);

    if (!user) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // зберігаємо користувача в req, щоб використовувати в контролерах
    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized" });
  }
};
