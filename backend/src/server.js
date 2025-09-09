const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

/** @type {{ id: string, title: string, completed: boolean }[]} */
let tasks = [];

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', async (req, res) => {
  const { title, completed } = req.body || {};
  if (typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ message: 'Field "title" is required and must be a non-empty string' });
  }
  const { v4: uuidv4 } = await import('uuid');
  const task = {
    id: uuidv4(),
    title: title.trim(),
    completed: Boolean(completed),
  };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { title, completed } = req.body || {};

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ message: 'If provided, "title" must be a non-empty string' });
    }
    tasks[index].title = title.trim();
  }
  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ message: 'If provided, "completed" must be a boolean' });
    }
    tasks[index].completed = completed;
  }

  res.json(tasks[index]);
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const before = tasks.length;
  tasks = tasks.filter(t => t.id !== id);
  if (tasks.length === before) {
    return res.status(404).json({ message: 'Task not found' });
  }
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});


