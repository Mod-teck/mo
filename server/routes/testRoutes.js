const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// @desc   Test database connection
// @route  GET /api/test-db
// @access Public
router.get('/', async (req, res) => {
  try {
    const state = mongoose.connection.readyState;
    const states = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };
    
    res.json({
      message: 'Database connection test',
      status: states[state] || 'unknown',
      database: mongoose.connection.name,
      readyState: state
    });
  } catch (err) {
    res.status(500).json({ message: 'Error testing connection', error: err.message });
  }
});

module.exports = router;
