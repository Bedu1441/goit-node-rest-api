REST API Contacts — HW06 (Email Verification)

Цей проєкт реалізує REST API для роботи з колекцією контактів та включає:
Реєстрацію користувача
Верифікацію email через лист
Повторну відправку листів
Авторизацію / аутентифікацію
Захищені маршрути
CRUD для контактів

Технології
Node.js
Express
PostgreSQL (Render)
Sequelize
JWT
Nodemailer (ukr.net SMTP)
Email Verification Flow

Після реєстрації користувач отримує verificationToken + лист на email.

Для підтвердження email потрібно перейти за посиланням:

GET /api/auth/verify/:verificationToken

Повторна відправка листа:

POST /api/auth/verify
Body: { "email": "example@example.com" }

Маршрути
Публічні
POST /api/auth/register
POST /api/auth/login
GET /api/auth/verify/:verificationToken
POST /api/auth/verify

Захищені (вимагають Bearer Token)
POST /api/auth/logout
GET /api/auth/current
PATCH /api/auth/subscription

Тестування через Postman
Реєстрація:
POST /api/auth/register
{
"email": "user@example.com",
"password": "123456"
}

Отримуємо:

user

verificationToken

Верифікація:
GET /api/auth/verify/<token>

Логін:
POST /api/auth/login

Повторна відправка:
POST /api/auth/verify
{
"email": "user@example.com"
}

Захищений запит:
Передаємо Bearer Token → Authorization → Bearer Token

Запуск проєкту локально
npm install
npm start

Необхідні змінні у .env:
PORT=3000
DB_URL=<URL Render PostgreSQL>
JWT_SECRET=supersecret
EMAIL_PASSWORD=<пароль до ukr.net>

Огляд структури
controllers/
routes/
models/
middlewares/
services/
schemas/
