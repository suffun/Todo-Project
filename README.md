# TaskFlow — Full-Stack Todo App 📋

A complete **MERN Stack** Todo application with **JWT Authentication**, built as a college mini project.

**Stack:** MongoDB · Express.js · React · Node.js

---

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── middleware/
│   │   └── auth.js          # JWT protect middleware
│   ├── models/
│   │   ├── User.js          # Mongoose User schema (bcrypt hashed passwords)
│   │   └── Todo.js          # Mongoose Todo schema
│   ├── routes/
│   │   ├── auth.js          # POST /register, POST /login, GET /me
│   │   └── todos.js         # Full CRUD + toggle for todos
│   ├── server.js            # Express app + MongoDB connection
│   ├── .env.example         # Environment variable template
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    └── src/
        ├── context/
        │   └── AuthContext.js   # React Context for auth state
        ├── pages/
        │   ├── Login.js         # Login page
        │   ├── Register.js      # Register page
        │   └── Dashboard.js     # Main todo dashboard
        ├── components/
        │   ├── TodoCard.js      # Individual todo item
        │   └── TodoModal.js     # Add/Edit todo modal
        ├── api.js               # Axios instance + all API calls
        ├── App.js               # Router + protected routes
        ├── App.css              # All global styles
        └── index.js
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or cloud instance)

### Installation & Setup

1. **Clone & Install Dependencies**
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

2. **Environment Setup**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system.

4. **Run the Application**
   ```bash
   # Terminal 1: Backend
   cd backend
   npm start

   # Terminal 2: Frontend
   cd frontend
   npm start
   ```

5. **Access the App**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5001/api

---

## 🔧 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Todos
- `GET /api/todos` - Get all todos for user (protected)
- `POST /api/todos` - Create new todo (protected)
- `PUT /api/todos/:id` - Update todo (protected)
- `DELETE /api/todos/:id` - Delete todo (protected)
- `PATCH /api/todos/:id/toggle` - Toggle completion (protected)

---

## 🎯 Features

- ✅ User Registration & Login with JWT
- ✅ Protected Routes
- ✅ Create, Read, Update, Delete Todos
- ✅ Toggle Todo Completion
- ✅ Priority & Due Date Support
- ✅ Responsive UI with React
- ✅ Toast Notifications
- ✅ MongoDB with Mongoose ODM

---

## 📝 Notes

- Backend runs on port 5001
- Frontend runs on port 3000 with proxy to backend
- JWT tokens stored in localStorage
- Passwords hashed with bcrypt
- MongoDB (local) or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free cluster
- npm

---

### 1. Clone / Download the project

```bash
# Navigate into the project root
cd todo-app
```

---

### 2. Setup the Backend

```bash
cd backend

# Install dependencies
npm install

# Create your .env file from the example
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/todo_app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

> **MongoDB Atlas URI example:**  
> `MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/todo_app`

Start the backend:

```bash
# Development (auto-restart with nodemon)
npm run dev

# OR Production
npm start
```

Server runs on **http://localhost:5000**

---

### 3. Setup the Frontend

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start the React app
npm start
```

App opens on **http://localhost:3000**

---

## 🔌 API Endpoints

### Auth Routes — `/api/auth`

| Method | Endpoint    | Access  | Description             |
|--------|-------------|---------|-------------------------|
| POST   | `/register` | Public  | Register a new user     |
| POST   | `/login`    | Public  | Login & get JWT token   |
| GET    | `/me`       | Private | Get current user info   |

**Register / Login Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

---

### Todo Routes — `/api/todos`  *(All Private — require Bearer token)*

| Method | Endpoint       | Description                        |
|--------|----------------|------------------------------------|
| GET    | `/`            | Get all todos (supports filters)   |
| POST   | `/`            | Create a new todo                  |
| PUT    | `/:id`         | Update a todo                      |
| DELETE | `/:id`         | Delete a todo                      |
| PATCH  | `/:id/toggle`  | Toggle completed status            |

**Query Filters for GET /api/todos:**
```
?completed=true|false
?priority=low|medium|high
```

**Create / Update Todo Body:**
```json
{
  "title": "Complete the assignment",
  "description": "Chapter 5 problems",
  "priority": "high",
  "dueDate": "2024-12-31"
}
```

---

## ✨ Features

- **JWT Authentication** — Secure login/register with token stored in localStorage
- **Protected Routes** — Frontend redirects unauthenticated users to login
- **Full CRUD** — Create, Read, Update, Delete todos
- **Toggle Complete** — One-click mark as done/undone
- **Priority Levels** — Low / Medium / High with color coding
- **Due Dates** — Set deadlines with overdue detection
- **Filter & Search** — Filter by status (all/active/completed) and priority
- **Stats Dashboard** — Live count of total, active, completed, and done rate
- **Responsive Design** — Works on mobile and desktop
- **Toast Notifications** — Success/error feedback on all actions

---

## 🛡️ Security Features

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- JWT tokens signed with a secret key, expire in 7 days
- Each user only sees **their own todos** (user-scoped queries)
- Authorization check on every update/delete operation
- Input validation on both frontend and backend

---

## 🗄️ MongoDB Schemas

### User
| Field      | Type   | Constraints                     |
|------------|--------|---------------------------------|
| name       | String | Required, max 50 chars          |
| email      | String | Required, unique, valid format  |
| password   | String | Required, min 6 chars, hashed   |
| timestamps | Date   | createdAt, updatedAt            |

### Todo
| Field       | Type    | Constraints                        |
|-------------|---------|------------------------------------|
| user        | ObjectId| Ref to User, required              |
| title       | String  | Required, max 200 chars            |
| description | String  | Optional, max 500 chars            |
| completed   | Boolean | Default: false                     |
| priority    | String  | Enum: low / medium / high          |
| dueDate     | Date    | Optional                           |
| timestamps  | Date    | createdAt, updatedAt               |

---

## 🧪 Test Credentials (for demo)

Create an account on the Register page — no pre-seeded users needed.

---

## 📦 Dependencies

### Backend
| Package      | Purpose                        |
|--------------|-------------------------------|
| express      | Web framework                  |
| mongoose     | MongoDB ODM                    |
| bcryptjs     | Password hashing               |
| jsonwebtoken | JWT auth tokens                |
| cors         | Cross-origin resource sharing  |
| dotenv       | Environment variables          |
| nodemon      | Dev auto-restart (devDep)      |

### Frontend
| Package          | Purpose                        |
|------------------|-------------------------------|
| react            | UI library                     |
| react-router-dom | Client-side routing            |
| axios            | HTTP client                    |
| react-hot-toast  | Toast notifications            |

---

## 👨‍💻 College Mini Project Info

- **Subject:** Web Technology / Full Stack Development
- **Stack:** MERN (MongoDB, Express.js, React, Node.js)
- **Architecture:** REST API (Backend) + SPA (Frontend)
- **Auth:** JWT (JSON Web Tokens) + bcrypt

---

*Built with ❤️ using the MERN Stack*
