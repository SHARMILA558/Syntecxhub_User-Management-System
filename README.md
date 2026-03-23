# 🛡️ UserCore — User Management System

A full-stack RESTful User Management System built for Web Development Internship.

---

## 📁 Project Structure

```
├── backend/
│   ├── server.js                          ← Express + Mongoose API
│   ├── package.json
│   └── UserManagement.postman_collection.json
└── frontend/
    └── index.html                         ← Dashboard UI
```

---

## ⚙️ Backend Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Steps
```bash
cd backend
npm install
node server.js
# ✅ Server running on http://localhost:5000
```

---

## 🔌 API Endpoints

| Method | Endpoint          | Description              |
|--------|-------------------|--------------------------|
| GET    | /api/health       | Health check (no auth)   |
| GET    | /api/users        | List all users           |
| GET    | /api/users/:id    | Get single user          |
| POST   | /api/users        | Create new user          |
| PUT    | /api/users/:id    | Update user              |
| DELETE | /api/users/:id    | Delete user              |

### Query Parameters for GET /api/users
- `?role=admin|editor|viewer`
- `?status=active|inactive`
- `?search=name`

---

## 🔐 Authentication

All endpoints (except /api/health) use **HTTP Basic Authentication**.

```
Username: admin
Password: admin123
```

In Postman: Authorization tab → Basic Auth → enter credentials.

---

## 📦 Request & Response Examples

### Create User (POST /api/users)
**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123",
  "role": "editor",
  "status": "active"
}
```
**Response (201):**
```json
{
  "message": "User created",
  "user": { "_id": "...", "name": "John Doe", "email": "john@example.com", "role": "editor", "status": "active" }
}
```

### Update User (PUT /api/users/:id)
```json
{ "role": "admin", "status": "active" }
```

---

## 🧪 Postman Testing

1. Import `UserManagement.postman_collection.json` into Postman
2. Collection already has Basic Auth pre-configured
3. Run **Create User** first to get a user ID
4. Copy `_id` from response → set as `{{userId}}` variable
5. Test all other endpoints

---

## 🎨 Frontend

Open `frontend/index.html` in a browser.

- **Demo mode** by default (works without backend)
- Connect to live backend by running `server.js` and the UI auto-connects
- Features: create, edit, delete users, filter by role/status, search by name

---

## 🧰 Tech Stack

| Layer      | Technology               |
|------------|--------------------------|
| Backend    | Node.js, Express.js      |
| Database   | MongoDB + Mongoose       |
| Auth       | HTTP Basic Authentication|
| Frontend   | Vanilla HTML/CSS/JS      |
| API Testing| Postman                  |
