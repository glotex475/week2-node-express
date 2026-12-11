require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api', (req, res) => {
  res.send('My Week 2 API');
});

app.get('/user/:id', (req, res) => {
  const { id } = req.params;
  res.send(`Accessing user ${id}`);
});

app.post('/user', (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  res.status(201).send(`User ${name} created`);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
