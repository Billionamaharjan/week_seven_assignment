const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

const router = express.Router();

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// CREATE: POST /api/tasks
router.post('/', async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'Title is required and must be a non-empty string.' });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({ error: 'Title must be 100 characters or fewer.' });
    }

    if (description !== undefined && typeof description !== 'string') {
      return res.status(400).json({ error: 'Description must be a string.' });
    }

    if (isCompleted !== undefined && typeof isCompleted !== 'boolean') {
      return res.status(400).json({ error: 'isCompleted must be a boolean.' });
    }

    if (dueDate !== undefined && dueDate !== null && Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({ error: 'dueDate must be a valid date.' });
    }

    const created = await Task.create({
      title: title.trim(),
      description: typeof description === 'string' ? description.trim() : '',
      isCompleted: isCompleted ?? false,
      dueDate: dueDate ? new Date(dueDate) : null,
    });

    return res.status(201).json(created);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
});

// READ ALL: GET /api/tasks (supports ?completed=true|false)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.completed !== undefined) {
      if (req.query.completed === 'true') {
        filter.isCompleted = true;
      } else if (req.query.completed === 'false') {
        filter.isCompleted = false;
      } else {
        return res.status(400).json({ error: 'Query parameter completed must be true or false.' });
      }
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (err) {
    return next(err);
  }
});

// READ INDIVIDUAL: GET /api/tasks/:id
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    return res.status(200).json(task);
  } catch (err) {
    return next(err);
  }
});

// UPDATE: PUT /api/tasks/:id and PATCH /api/tasks/:id
async function handleUpdate(req, res, next) {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const updates = {};

    if (req.body.title !== undefined) {
      if (typeof req.body.title !== 'string' || req.body.title.trim().length === 0) {
        return res.status(400).json({ error: 'Title must be a non-empty string.' });
      }
      if (req.body.title.trim().length > 100) {
        return res.status(400).json({ error: 'Title must be 100 characters or fewer.' });
      }
      updates.title = req.body.title.trim();
    }

    if (req.body.description !== undefined) {
      if (typeof req.body.description !== 'string') {
        return res.status(400).json({ error: 'Description must be a string.' });
      }
      updates.description = req.body.description.trim();
    }

    if (req.body.isCompleted !== undefined) {
      if (typeof req.body.isCompleted !== 'boolean') {
        return res.status(400).json({ error: 'isCompleted must be a boolean.' });
      }
      updates.isCompleted = req.body.isCompleted;
    }

    if (req.body.dueDate !== undefined) {
      if (req.body.dueDate === null) {
        updates.dueDate = null;
      } else if (Number.isNaN(Date.parse(req.body.dueDate))) {
        return res.status(400).json({ error: 'dueDate must be a valid date.' });
      } else {
        updates.dueDate = new Date(req.body.dueDate);
      }
    }

    const updated = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    return res.status(200).json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
}

router.put('/:id', handleUpdate);
router.patch('/:id', handleUpdate);

// DELETE: DELETE /api/tasks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const deleted = await Task.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    return res.status(204).send();
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
