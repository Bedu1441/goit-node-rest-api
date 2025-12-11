import { DataTypes, Model } from "sequelize";
import sequelize from "../db/sequelize.js";

class User extends Model {}

User.init(
  {
    // інші поля...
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
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "starter",
    },
    // 👉 НОВЕ ПОЛЕ
    avatarURL: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
  }
);

export default User;
