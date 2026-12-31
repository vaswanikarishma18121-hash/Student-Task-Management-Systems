// Module 2: Dashboard
const express = require('express');
const Task = require('../models/Task');
const { isLoggedIn } = require('../middleware/auth');

const router = express.Router();

router.get('/', isLoggedIn, async (req, res) => {
  try {
    const userId = req.session.userId;

    // count the tasks (only of this student)
    const total = await Task.countDocuments({ user: userId });
    const pending = await Task.countDocuments({ user: userId, status: 'Pending' });
    const inProgress = await Task.countDocuments({ user: userId, status: 'In Progress' });
    const completed = await Task.countDocuments({ user: userId, status: 'Completed' });

    // upcoming tasks = not completed and due date is today or later
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingTasks = await Task.find({
      user: userId,
      status: { $ne: 'Completed' },
      dueDate: { $gte: today }
    }).sort({ dueDate: 1 }).limit(5);

    res.render('dashboard', {
      title: 'Dashboard',
      total, pending, inProgress, completed,
      upcomingTasks
    });
  } catch (err) {
    console.log(err);
    res.send('Error loading dashboard');
  }
});

module.exports = router;
