const db = require('../config/db');

const getAllRatings = (req, res) => {
  res.send('Dummy getAllRatings');
};

const getRatingsByStore = (req, res) => {
  const storeId = req.params.storeId;
  res.send(`Dummy ratings for store ${storeId}`);
};

const addRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    if (!storeId || !rating) {
      return res.status(400).json({ error: 'Store ID and rating are required' });
    }

    const [existing] = await db.promise().query(
      'SELECT * FROM ratings WHERE user_id = ? AND store_id = ?',
      [userId, storeId]
    );

    if (existing.length > 0) {
      await db.promise().query(
        'UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?',
        [rating, userId, storeId]
      );
    } else {
      await db.promise().query(
        'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)',
        [userId, storeId, rating]
      );
    }

    res.json({ message: 'Rating submitted successfully' });
  } catch (error) {
    console.error('Error in addRating:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllRatings,
  getRatingsByStore,
  addRating
};
