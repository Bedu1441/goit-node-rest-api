// models/user.js
import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  subscription: {
    type: DataTypes.ENUM("starter", "pro", "business"),
    defaultValue: "starter",
  },

  token: {
    type: DataTypes.STRING,
    allowNull: true,
  },

  avatarURL: {
    type: DataTypes.STRING,
    allowNull: true,
  },

  // 🔹 нове поле — чи верифіковано email
  verify: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },

  // 🔹 нове поле — токен для підтвердження email
  verificationToken: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

export default User;
