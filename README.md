# Contacts REST API (Node.js, Express, PostgreSQL, Sequelize, JWT Authentication)

Проєкт створений у рамках домашнього завдання Тема 7 — Аутентифікація та авторизація.  
Реалізовано повний REST API для роботи з колекцією контактів із підтримкою реєстрації,
логіну, захисту маршрутів через JWT, а також прив’язки контактів до власника.

---

## Використані технології

- Node.js
- Express
- PostgreSQL
- Sequelize ORM
- JWT (jsonwebtoken)
- bcryptjs
- dotenv
- Joi — для валідації

---

## Запуск проєкту

### 1. Встановити всі залежності:

```bash
npm install
```

### 2. Створити файл `.env` у корені проєкту:

```env
JWT_SECRET=your_secret_key
```

### 3. Синхронізувати таблиці з базою:

```bash
node sync.js
```

### 4. Запустити сервер:

```bash
npm start
```

---

# Маршрути API

## AUTH (`/api/auth/...`)

### ### POST /api/auth/register

Реєстрація нового користувача.

#### Request body:

```json
{
  "email": "example@example.com",
  "password": "examplepassword"
}
```

#### Success response:

```json
{
  "user": {
    "email": "example@example.com",
    "subscription": "starter"
  }
}
```

---

### ### POST /api/auth/login

Логін користувача + отримання JWT.

#### Request body:

```json
{
  "email": "example@example.com",
  "password": "examplepassword"
}
```

#### Success response:

```json
{
  "token": "jwt-token",
  "user": {
    "email": "example@example.com",
    "subscription": "starter"
  }
}
```

---

### ### GET /api/auth/current

Повертає інформацію про поточного користувача.

> Потрібна авторизація (JWT)

#### Headers:

```
Authorization: Bearer <token>
```

#### Response:

```json
{
  "email": "example@example.com",
  "subscription": "starter"
}
```

---

### ### POST /api/auth/logout

Вихід користувача — токен видаляється з БД.

> Потрібна авторизація (JWT)

#### Response:

`204 No Content`

---

### ### PATCH /api/auth/subscription

Оновлення підписки (додаткове завдання).

#### Request body:

```json
{
  "subscription": "pro"
}
```

---

# Contacts API (`/api/contacts/...`)

> ❗ Усі маршрути контактів захищені → потрібно передавати токен.
> Користувач працює тільки зі своїми контактами (owner).

---

## GET /api/contacts

Повертає список контактів користувача.

Підтримує:

- `page`
- `limit`
- `favorite=true|false`

---

## GET /api/contacts/:id

Повертає конкретний контакт.

---

## POST /api/contacts

Створення контакту.

#### Request body:

```json
{
  "name": "User Name",
  "email": "email@example.com",
  "phone": "1234567890",
  "favorite": false
}
```

---

## DELETE /api/contacts/:id

Видаляє контакт.

---

## PUT /api/contacts/:id

Оновлює весь контакт.

---

## PATCH /api/contacts/:id/favorite

Оновлює статус `favorite`.

---

# Структура проєкту

```
goit-node-rest-api/
│
├── controllers/
│   ├── authController.js
│   └── contactsControllers.js
│
├── middlewares/
│   └── auth.js
│
├── models/
│   ├── user.js
│   └── contactModel.js
│
├── routes/
│   ├── authRouter.js
│   └── contactsRouter.js
│
├── schemas/
│   └── authSchemas.js
│
├── sync.js
├── app.js
├── package.json
└── .env
```

---

# Функціонал, який реалізовано (відповідає ТЗ GoIT)

- [x] Реєстрація користувача
- [x] Унікальний email
- [x] Валідація через Joi
- [x] Хешування пароля
- [x] Логін + JWT
- [x] Зберігання токена в БД
- [x] Middleware `auth`
- [x] Захист всіх роутів контактів
- [x] Прив’язка `owner` до контактів
- [x] Пагінація
- [x] Фільтр `favorite`
- [x] Logout
- [x] Current user
- [x] Оновлення subscription (додаткове завдання)
