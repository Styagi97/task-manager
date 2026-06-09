# Task Manager Backend

REST API for the Task Manager application.

## Features

* User Authentication
* JWT Authorization
* Task CRUD Operations
* Protected Routes
* MongoDB Integration

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* dotenv

## Installation

npm install

## Environment Variables

Create a .env file

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

## Run Server

npm run server

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Tasks

GET /api/tasks/all

POST /api/tasks/create

PUT /api/tasks/update/:id

DELETE /api/tasks/delete/:id

## Authentication

Protected routes require:

Authorization: Bearer <token>

## Author

Shivani Tyagi
