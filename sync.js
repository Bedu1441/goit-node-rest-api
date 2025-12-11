import sequelize, { connectDB } from './db/db.js';
import Contact from './models/contactModel.js';

async function syncDatabase() {
  try {
    // Переконаємось, що є підключення
    await connectDB();

    // Синхронізуємо моделі з БД (alter не створює нову таблицю, а підлаштовує структуру)
    await sequelize.sync({ alter: true });

    console.log('Models synchronized successfully');
  } catch (error) {
    console.error('Sync error:', error);
  } finally {
    await sequelize.close();
  }
}

syncDatabase();
