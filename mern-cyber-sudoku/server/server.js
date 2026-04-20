require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Puzzle = require('./models/Puzzle');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cyber_sudoku';

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// API Routes
app.get('/api/puzzles', async (req, res) => {
  try {
    const puzzles = await Puzzle.find({}).sort({ created_at: -1 });
    res.status(200).json({ success: true, data: puzzles });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Failed to fetch puzzles' });
  }
});

app.post('/api/puzzles', async (req, res) => {
  try {
    const puzzle = await Puzzle.create(req.body);
    res.status(201).json({ success: true, data: puzzle });
  } catch (error) {
    res.status(400).json({ success: false, error: 'Failed to create puzzle' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
