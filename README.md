# GoIT Node.js — HW05 Avatars

Домашнє завдання. Тема 9. Робота з файлами та тестування додатків.

Проєкт — REST API для роботи з колекцією контактів та авторизації користувачів з можливістю завантаження аватарок.

## Встановлення

```bash
git clone <url-репозиторію>
cd goit-node-rest-api
npm install
Створити файл .env у корені проєкту і додати змінні оточення:

env
Copy code
DB_HOST=...
DB_PORT=5432
DB_NAME=...
DB_USER=...
DB_PASSWORD=...

JWT_SECRET=supersecret123
PORT=3000
(значення для Postgres беруться з Render.)

Запуск
bash
Copy code
npm start
Сервер стартує на http://localhost:3000.

Основні роуты
Auth
POST /api/auth/register — реєстрація користувача

Body (JSON): { "email": "user@example.com", "password": "12345678" }

При реєстрації автоматично генерується avatarURL за допомогою gravatar.

POST /api/auth/login — логін

Body (JSON): { "email": "user@example.com", "password": "12345678" }

Відповідь: token + об’єкт user.

POST /api/auth/logout — логаут (потрібен токен)

GET /api/auth/current — поточний користувач (потрібен токен)

PATCH /api/auth/subscription — оновлення підписки (додаткове завдання)

PATCH /api/auth/avatars — оновлення аватарки (потрібен токен)

Тип запиту: multipart/form-data

Поле: avatar (File)

Алгоритм:

файл спочатку зберігається у папку temp

після цього переноситься у public/avatars з унікальним ім’ям <userId>.<ext>

в базі оновлюється поле avatarURL

Відповідь: { "avatarURL": "/avatars/<filename>" }

Contacts
Роути контактів залишаються з попередніх домашніх завдань (/api/contacts).

Перевірка через Postman
Реєстрація: POST /api/auth/register

Логін: POST /api/auth/login → скопіювати token

Current: GET /api/auth/current з заголовком Authorization: Bearer <token>

Оновлення аватара: PATCH /api/auth/avatars

Authorization → Bearer <token>

Body → form-data → avatar: File
```
