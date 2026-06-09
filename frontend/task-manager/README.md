# Task Manager Frontend

A modern Task Management application built with React, Vite, Tailwind CSS, Context API, Axios, React Router, and JWT Authentication.

## Features

* User Registration & Login
* JWT Authentication
* Protected Routes
* Create Task
* Update Task
* Delete Task
* Task Status Toggle
* Search Tasks
* Filter Tasks
* Pagination
* Responsive UI
* Toast Notifications
* Modern Dashboard Design

---

## Tech Stack

### Frontend

* React 19
* Vite
* Tailwind CSS 4
* React Router DOM
* Axios
* React Toastify
* React Icons
* Context API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

---

## Project Structure

src/

├── api/

│ └── axiosConfig.js

│

├── components/

│ ├── Navbar.jsx

│ ├── DashboardHeader.jsx

│ ├── StatsCards.jsx

│ ├── SearchFilter.jsx

│ ├── Pagination.jsx

│ ├── TaskCard.jsx

│ ├── TaskList.jsx

│ ├── TaskForm.jsx

│ ├── LoadingSpinner.jsx

│ └── EmptyTasks.jsx

│

├── context/

│ ├── AuthContext.jsx

│ └── TaskContext.jsx

│

├── pages/

│ ├── Login.jsx

│ ├── Register.jsx

│ ├── Dashboard.jsx

│ └── TaskModal.jsx

│

├── routes/

│ └── ProtectedRoute.jsx

│

├── App.jsx

└── main.jsx

---

## Installation

### Clone Repository

git clone https://github.com/yourusername/task-manager-frontend.git

cd task-manager-frontend

### Install Dependencies

npm install

### Start Development Server

npm run dev

Application runs on:

http://localhost:5173

---

## Environment Variables

Create a .env file in the project root.

VITE_API_URL=http://localhost:5000/api

---

## Required Packages

npm install axios react-router-dom react-icons react-toastify

npm install tailwindcss @tailwindcss/vite

---

## Authentication Flow

1. User registers an account.
2. User logs in.
3. JWT token is stored in Local Storage.
4. Axios automatically attaches token to requests.
5. Protected routes verify authentication state.
6. Logout removes token and user data.

---

## Dashboard Features

### Statistics

* Total Tasks
* Completed Tasks
* Pending Tasks

### Task Management

* Create Task
* Edit Task
* Delete Task
* Update Status

### Search & Filter

* Search by title
* Filter by status

### Pagination

* Navigate tasks page by page
* Previous / Next controls

---

## Available Scripts

### Run Development Server

npm run dev

### Build Project

npm run build

### Preview Production Build

npm run preview

---

## Future Improvements

* Dark Mode
* Task Priority Levels
* Due Dates
* Drag & Drop Tasks
* User Profile Management
* Task Categories
* Team Collaboration
* Notifications

---

## Author

Shivani Tyagi

MERN Stack Developer

Built for learning React, Context API, JWT Authentication, REST APIs, and full-stack application development.
