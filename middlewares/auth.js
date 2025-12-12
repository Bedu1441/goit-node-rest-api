// middlewares/auth.js
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const { JWT_SECRET = "default_secret" } = process.env;

export const auth = async (req, res, next) => {
  try {
    const { authorization = "" } = req.headers;

    const [bearer, token] = authorization.split(" ");

    if (bearer !== "Bearer" || !token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    let payload;

    try {
      payload = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const user = await User.findByPk(payload.id);

    if (!user || user.token !== token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // збережемо потрібні дані користувача в req
    req.user = {
      id: user.id,
      email: user.email,
      subscription: user.subscription,
    };

    next();
  } catch (err) {
    next(err);
  }
};
