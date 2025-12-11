// middlewares/auth.js
import jwt from "jsonwebtoken";
import User from "../models/user.js";

export const auth = async (req, res, next) => {
  try {
    const { authorization = "" } = req.headers;
    const [type, token] = authorization.split(" ");

    // ❌ Якщо заголовок порожній або не Bearer
    if (type !== "Bearer" || !token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    let payload;

    try {
      // Перевіряємо токен
      payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Знаходимо юзера по id
    const user = await User.findByPk(payload.id);

    if (!user || user.token !== token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Зберігаємо користувача в req
    req.user = user;

    next();
  } catch (err) {
    next(err);
  }
};
