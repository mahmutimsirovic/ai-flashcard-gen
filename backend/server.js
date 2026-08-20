require('dotenv').config();
const express = require('express');
const path = require('path');
const flashcardsRoute = require('./routes/flashcards');

const app = express();
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Default route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// API route
app.use('/api/flashcards', flashcardsRoute);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
