# Week 8 CRUD Project

Simple CRUD API using Node.js (Express) and SQLite.

Entities:
- Students
- Courses

Prerequisites
- Node.js (>= 14)

Install and run (Windows PowerShell):

1. Install dependencies
   npm install

2. Start the server
   npm start

The server listens on http://localhost:3000.

The API endpoints:

Students
- GET /students
- GET /students/:id
- POST /students    { "name": "Alice", "email": "a@example.com", "age": 21 }
- PUT /students/:id { any of name, email, age }
- DELETE /students/:id

Courses
- GET /courses
- GET /courses/:id
- POST /courses     { "title": "Math 101", "description": "Intro to Math" }
- PUT /courses/:id  { title, description }
- DELETE /courses/:id

Notes
- The SQLite database file `database.sqlite` will be created in the project root when the app runs.
- To reset the data, stop the server and delete `database.sqlite`.
