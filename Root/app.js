// Student Task Management System
// Made by: Karishma Vaswani
// Minor Project - Web Development (EJS, Node.js, Express.js, MongoDB)

const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const dashboardRoutes = require('./routes/dashboard');

const app = express();

// ---------- Database connection ----------
// If you use MongoDB Atlas, paste your link here instead
const MONGO_URL = 'mongodb://127.0.0.1:27017/student_task_manager';

mongoose.connect(MONGO_URL)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err));

// ---------- Settings ----------
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// to read form data (req.body)
app.use(express.urlencoded({ extended: true }));

// to use css file from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// ---------- Session setup ----------
app.use(session({
  secret: 'my_secret_key_for_college_project',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
}));

// make user name and messages available in every ejs file
app.use((req, res, next) => {
  res.locals.userName = req.session.userName || null;
  res.locals.message = req.session.message || null;
  req.session.message = null; // show the message only once
  next();
});

// ---------- Routes ----------
app.get('/', (req, res) => {
  if (req.session.userId) {
    res.redirect('/dashboard');
  } else {
    res.redirect('/login');
  }
});

app.use('/', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/tasks', taskRoutes);

// if page is not found
app.use((req, res) => {
  res.status(404).send('Page not found');
});

// ---------- Start server ----------
const PORT = 3000;
app.listen(PORT, () => {
  console.log('Server is running on http://localhost:' + PORT);
});
