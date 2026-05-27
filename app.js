
require('dotenv').config();

const express = require('express');
const app = express();
const logRequest = require('./middlewares/logger.js');
const validatetodo = require('./middlewares/validator.js');
const validatetodopatch = require('./middlewares/validatorpatch.js');
const errorhandler = require('./middlewares/errorHandler.js');
app.use(logRequest);

app.use(express.json()); // Parse JSON bodies




let todos = [
  { id: 1, task: 'Learn Node.js', completed: true },
  { id: 2, task: 'Build CRUD API', completed: true },
  { id: 3, task: 'Finish week4', completed: false },
];

//added GET active only
// GET Active – only incomplete todos
app.get('/todos/active', (req, res, next) => {
 try {
   const activeTodos = todos.filter((t) => !t.completed);
  res.status(200).json(activeTodos);
 } catch (error) {
   next (error);
 }
});


// GET All – Read   //edited to get a single read
app.get('/todos/:id', (req, res, next) => {
  const id = parseInt(req.params.id);
  if (isNaN(id))
    throw new Error('invalid iD');
  try {
    const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.status(200).json(todo); // Send array as JSON
  } catch (error) {
    next (error);
  }
});

// POST New – Create  //added a validation field "task required"
app.post('/todos', validatetodo, (req, res, next) => {
  try {
    const { task } = req.body; // extract task
  const newTodo = { id: todos.length + 1, ...req.body, task: task, completed: false }; // Auto-ID
  if (!task || task.trim() === '') {
    return res.status(400).json({ error: "'task' field is required" });
  }
  todos.push(newTodo);
  res.status(201).json(newTodo); // Echo back
  } catch (error) {
    next (error);
  }
});

// PATCH Update – Partial
app.patch('/todos/:id', (req, res, next) => {
  try {
    const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  Object.assign(todo, req.body); // Merge: e.g., {completed: true}
  res.status(200).json(todo);
  } catch (error) {
    next (error);
  }
});

// DELETE Remove
app.delete('/todos/:id', (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id); // Array.filter() – non-destructive
  if (todos.length === initialLength)
    return res.status(404).json({ error: 'Not found' });
  res.status(204).send(); // Silent success
  } catch (error) {
    next (error);
  }
});

app.get('/todos/completed', (req, res, next) => {
 try {
   const completed = todos.filter((t) => t.completed);
  res.json(completed); // Custom Read!
 } catch (error) {
   next (error);
 }
});

/*app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Server error!' });
});*/

app.use(errorhandler);

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
