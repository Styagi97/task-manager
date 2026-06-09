# 🚀 MERN Task Manager

![Frontend](https://img.shields.io/badge/Frontend-React-blue?logo=react)
![Backend](https://img.shields.io/badge/Backend-Node.js-green?logo=node.js)
![Database](https://img.shields.io/badge/Database-MongoDB-green?logo=mongodb)
![Auth](https://img.shields.io/badge/Auth-JWT-red)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Status](https://img.shields.io/badge/Status-Completed-success)

A full-stack Task Management Application built using the MERN Stack (MongoDB, Express.js, React, Node.js). The application helps users organize tasks efficiently with authentication, task tracking, search, filtering, pagination, and responsive UI features.

---

## ✨ Features

* 🔐 JWT Authentication & Authorization
* 📝 Create, Read, Update, Delete Tasks (CRUD)
* 📋 Task Status Management (Pending / Completed)
* 🔍 Search Tasks by Title
* 🎯 Filter Tasks by Status
* 📄 Pagination
* 🔒 Protected Routes
* 🔔 Toast Notifications
* 📱 Fully Responsive Design
* ⚡ Modern UI with Tailwind CSS
* ✏️ Task Editing Modal
* ➕ Task Creation Modal

---

## 🛠 Tech Stack

### 💻 Frontend

* React.js
* Vite
* Tailwind CSS v4
* Context API
* React Router DOM
* Axios
* React Toastify
* React Icons

### ⚙️ Backend

* Node.js
* Express.js
* JWT Authentication
* bcrypt.js
* REST APIs

### 🗄 Database

* MongoDB Atlas
* Mongoose ODM

---

## 📸 Screenshots

### Login Page

![Login Page](./assets/login.png)

---

### Register Page

![Register Page](./assets/register.png)

---

### Dashboard

![Dashboard](./assets/dashboard.png)

---

### Create Task

![Create Task](./assets/create-task.png)

---

### Edit Task

![Edit Task](./assets/edit-task.png)

---

### Pagination

![Pagination](./assets/pagination.png)

---

## 📂 Project Structure

```text
task-manager/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── api/
│   │
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── server.js
│
├── assets/
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Styagi97/task-manager.git

cd task-manager
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

### Backend Setup

```bash
cd backend

npm install

npm run server
```

Backend runs on:

```text
http://localhost:5000
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## 🚀 Future Enhancements

* 🌙 Dark Mode
* ⭐ Task Priority Levels
* 📅 Due Dates & Reminders
* 🖱️ Drag & Drop Task Management
* 📊 Dashboard Analytics
* 👤 User Profile Management
* 📧 Email Notifications
* 👥 Team Collaboration
* 📱 PWA Support

---

## 👩‍💻 Author

### Shivani Tyagi

Aspiring MERN Stack Developer

GitHub: https://github.com/Styagi97

LinkedIn: www.linkedin.com/in/shivani-tyagi-7290363b3

---

## 📜 License

This project is licensed under the MIT License.

---

 
