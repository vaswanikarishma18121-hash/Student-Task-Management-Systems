# Student Task Management System

**Minor Project - Web Development (EJS, Node.js, Express.js, MongoDB)**
**Made by:** Karishma Vaswani

A web app where students can register, login and manage their own tasks.

## Modules
1. User Authentication - register, login, logout (password hashing + sessions)
2. Dashboard - total / pending / in-progress / completed count + upcoming tasks
3. Task Management - add, view, edit, delete tasks
4. Task Status Management - Pending, In Progress, Completed
5. Search and Filter - search by title, filter by category / priority / status

## How to run
1. Install Node.js and MongoDB (and make sure MongoDB is running)
2. Open the project folder in terminal and run:
   ```
   npm install
   npm start
   ```
3. Open `http://localhost:3000` in the browser

## Folder structure
```
student-task-manager/
  app.js              main file (server, session, routes)
  models/             User.js and Task.js (mongoose schemas)
  routes/             auth.js, dashboard.js, tasks.js
  middleware/         auth.js (login check)
  views/              ejs pages
  public/             style.css
```

## Technologies used
Node.js, Express.js, EJS, MongoDB (Mongoose), express-session, bcryptjs
