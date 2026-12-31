// Module 3, 4 and 5: Task Management, Status Management, Search and Filter
const express = require('express');
const Task = require('../models/Task');
const { isLoggedIn } = require('../middleware/auth');

const router = express.Router();

// every route in this file needs login
router.use(isLoggedIn);

// ----- Show all tasks (with search and filter) -----
router.get('/', async (req, res) => {
  try {
    const { search, category, priority, status } = req.query;

    // always only this student's tasks
    const filter = { user: req.session.userId };

    // search by title
    if (search) {
      // $options 'i' means ignore capital/small letters
      filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    }
    if (category) filter.category = category;
    if (priority) filter.priority = priority;
    if (status) filter.status = status;

    const tasks = await Task.find(filter).sort({ dueDate: 1 });

    res.render('tasks', {
      title: 'My Tasks',
      tasks,
      search: search || '',
      category: category || '',
      priority: priority || '',
      status: status || ''
    });
  } catch (err) {
    console.log(err);
    res.send('Error loading tasks');
  }
});

// ----- Show add task form -----
router.get('/new', (req, res) => {
  res.render('task-form', { title: 'Add Task', task: null });
});

// ----- Create a task -----
router.post('/', async (req, res) => {
  try {
    const { title, description, category, dueDate, priority } = req.body;

    await Task.create({
      title,
      description,
      category,
      dueDate,
      priority,
      user: req.session.userId
    });

    req.session.message = 'Task added successfully';
    res.redirect('/tasks');
  } catch (err) {
    console.log(err);
    req.session.message = 'Could not add task. Please check the details';
    res.redirect('/tasks/new');
  }
});

// ----- View one task -----
router.get('/:id', async (req, res) => {
  try {
    // checking user also so that a student cannot open someone else's task
    const task = await Task.findOne({ _id: req.params.id, user: req.session.userId });

    if (!task) {
      req.session.message = 'Task not found';
      return res.redirect('/tasks');
    }

    res.render('task-view', { title: 'Task Details', task });
  } catch (err) {
    console.log(err);
    res.redirect('/tasks');
  }
});

// ----- Show edit form -----
router.get('/:id/edit', async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.session.userId });

    if (!task) {
      req.session.message = 'Task not found';
      return res.redirect('/tasks');
    }

    res.render('task-form', { title: 'Edit Task', task });
  } catch (err) {
    console.log(err);
    res.redirect('/tasks');
  }
});

// ----- Update the task -----
router.post('/:id/edit', async (req, res) => {
  try {
    const { title, description, category, dueDate, priority, status } = req.body;

    await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.session.userId },
      { title, description, category, dueDate, priority, status }
    );

    req.session.message = 'Task updated successfully';
    res.redirect('/tasks');
  } catch (err) {
    console.log(err);
    req.session.message = 'Could not update task';
    res.redirect('/tasks');
  }
});

// ----- Change only the status (Pending / In Progress / Completed) -----
router.post('/:id/status', async (req, res) => {
  try {
    await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.session.userId },
      { status: req.body.status }
    );

    req.session.message = 'Status updated to ' + req.body.status;
    // go back to the page where the student was
    res.redirect(req.get('Referer') || '/tasks');
  } catch (err) {
    console.log(err);
    req.session.message = 'Could not update status';
    res.redirect('/tasks');
  }
});

// ----- Delete the task -----
router.post('/:id/delete', async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, user: req.session.userId });

    req.session.message = 'Task deleted';
    res.redirect('/tasks');
  } catch (err) {
    console.log(err);
    req.session.message = 'Could not delete task';
    res.redirect('/tasks');
  }
});

module.exports = router;
