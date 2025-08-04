const express = require('express');
const router = express.Router();

const {
  getAllRatings,
  getRatingsByStore,
  addRating
} = require('../controllers/ratingController');

const auth = require('../middleware/authMiddleware');

// Routes
router.get('/', auth(['admin']), getAllRatings);
router.get('/store/:storeId', auth(['admin', 'user']), getRatingsByStore);
router.post('/', auth(['user']), addRating);

module.exports = router;
