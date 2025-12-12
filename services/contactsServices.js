// services/contactsServices.js

// Це тимчасовий сервіс-заглушка для контактів,
// щоб програма коректно запускалась.
// Пізніше тут можна буде реалізувати реальну логіку роботи з БД.

const contactsService = {
  async getAll() {
    // поки що просто повертаємо порожній масив
    return [];
  },

  async getById(id) {
    // поки що нічого не шукаємо
    return null;
  },

  async create(data) {
    // тимчасова заглушка
    return { id: 1, ...data };
  },

  async update(id, data) {
    // заглушка
    return { id, ...data };
  },

  async remove(id) {
    // заглушка
    return true;
  },
};

export default contactsService;
