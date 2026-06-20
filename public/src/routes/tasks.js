const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

router.use(authenticateToken);

// GET tasks for a project
router.get('/project/:projectId', async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { projectId: req.params.projectId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// CREATE task
router.post('/', async (req, res) => {
  try {
    const { name, description, priority, dueDate, projectId } = req.body;
    const task = await prisma.task.create({
      data: {
        name,
        description,
        priority: priority || 'MEDIUM',
        dueDate: dueDate ? new Date(dueDate) : null,
        projectId,
        userId: req.user.id
      }
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// UPDATE task
router.put('/:id', async (req, res) => {
  try {
    const { name, description, priority, status, dueDate } = req.body;
    const task = await prisma.task.updateMany({
      where: { id: req.params.id, userId: req.user.id },
      data: {
        name, description, priority, status,
        dueDate: dueDate ? new Date(dueDate) : undefined
      }
    });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE task
router.delete('/:id', async (req, res) => {
  try {
    await prisma.task.deleteMany({
      where: { id: req.params.id, userId: req.user.id }
    });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// TOGGLE task completion
router.patch('/:id/toggle', async (req, res) => {
  try {
    const task = await prisma.task.findFirst({
      where: { id: req.params.id }
    });
    if (!task) return res.status(404).json({ error: 'Task not found' });
    
    const updated = await prisma.task.update({
      where: { id: req.params.id },
      data: { status: task.status === 'completed' ? 'pending' : 'completed' }
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;