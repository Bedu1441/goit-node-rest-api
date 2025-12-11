import { Sequelize } from 'sequelize';

// СЮДИ ВСТАВ ПОВНИЙ External Database URL З RENDER:
const DB_URL = 'postgresql://dbcontacts_64bv_user:FUqB0dlordcjZyJb7gHdboVompvqz4lS@dpg-d4sljcccjiac739lsb4g-a.virginia-postgres.render.com/db_contacts_o0eu';

const sequelize = new Sequelize(DB_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
});

export async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('Database connection successful');
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
}

connectDB();

export default sequelize;
