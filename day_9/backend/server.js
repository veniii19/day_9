const express = require('express');
const app = express();

app.use(express.json());  // to parse JSON bodies

let items = []; // This will store your data in-memory

// GET route to test if server works
app.get('/', (req, res) => {
  res.send('Server is running!');
});

// GET all items
app.get('/items', (req, res) => {
  res.json(items);
});

// POST a new item
app.post('/items', (req, res) => {
  const newItem = req.body;  // get data sent in POST body
  items.push(newItem);       // add item to array
  res.status(201).json(newItem);  // send back the created item with status 201
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
