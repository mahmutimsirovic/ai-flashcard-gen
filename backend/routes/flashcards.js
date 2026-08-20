const express = require('express');
const router = express.Router();
const { generateFlashcards } = require('../utils/ai');

router.post('/', async (req, res) => {
  try {
    const { text } = req.body;
    console.log("Received text:", text);
    const flashcards = await generateFlashcards(text);
    res.json(flashcards);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate flashcards' });
  }
});

module.exports = router;
