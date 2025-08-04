const express = require('express');
const router = express.Router(); // ✅ Don't forget this!
const db = require('../config/db');

// Register route
router.post('/auth/register', (req, res) => {
  const { name, email } = req.body;

  db.query(
    'INSERT INTO users (name, email) VALUES (?, ?)',
    [name, email],
    (err, result) => {
      if (err) {
        console.error('Error inserting user:', err);
        return res.status(500).json({ error: 'DB error' });
      }
      res.json({ message: 'User registered successfully', id: result.insertId });
    }
  );
});

module.exports = router;
