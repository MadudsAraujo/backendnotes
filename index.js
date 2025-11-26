const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
const DB_FILE = path.join(__dirname, 'db.json');

// ensure db file exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ books: [], nextId: 1 }, null, 2));
}

function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// CRUD for "books" entity
app.get('/books', (req, res) => {
  const db = readDB();
  res.json(db.books);
});

app.get('/books/:id', (req, res) => {
  const db = readDB();
  const book = db.books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json(book);
});

app.post('/books', (req, res) => {
  const db = readDB();
  const { title, author } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  const book = { id: db.nextId++, title, author: author || '' };
  db.books.push(book);
  writeDB(db);
  res.status(201).json(book);
});

app.put('/books/:id', (req, res) => {
  const db = readDB();
  const id = Number(req.params.id);
  const idx = db.books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.books[idx] = { ...db.books[idx], ...req.body, id };
  writeDB(db);
  res.json(db.books[idx]);
});

app.delete('/books/:id', (req, res) => {
  const db = readDB();
  const id = Number(req.params.id);
  const idx = db.books.findIndex(b => b.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const removed = db.books.splice(idx, 1)[0];
  writeDB(db);
  res.json(removed);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
