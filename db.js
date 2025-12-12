// db.js
import { Sequelize } from "sequelize";

const { DB_URL } = process.env;

if (!DB_URL) {
  console.error("❌ DB_URL is not defined in .env");
}

const sequelize = new Sequelize(DB_URL, {
  dialect: "postgres",
  protocol: "postgres",
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

export default sequelize;
