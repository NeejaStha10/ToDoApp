
const express = require('express');
const mongoose = require('mongoose');
const Task = require('../model/task');

const router = express.Router();

// Create Task
router.post('/', async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body || {};

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Title is required'
            });
        }

        const task = await Task.create({
            title,
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json(task);

    } catch (error) {
        next(error);
    }
});

// Read All Tasks
router.get('/', async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            if (req.query.completed !== 'true' &&
                req.query.completed !== 'false') {
                return res.status(400).json({
                    message: 'Completed must be true or false'
                });
            }

            filter.isCompleted = req.query.completed === 'true';
        }

        const tasks = await Task.find(filter);

        res.status(200).json(tasks);

    } catch (error) {
        next(error);
    }
});

// Read Individual Task
router.get('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json(task);

    } catch (error) {
        next(error);
    }
});

// Update Task
router.put('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        const { title, description, isCompleted = false, dueDate } = req.body || {};

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Title is required'
            });
        }

        task.title = title;
        task.description = description;
        task.isCompleted = isCompleted;
        task.dueDate = dueDate;

        const updatedTask = await task.save();

        res.status(200).json(updatedTask);

    } catch (error) {
        next(error);
    }
});

// Delete Task
router.delete('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully'
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;
