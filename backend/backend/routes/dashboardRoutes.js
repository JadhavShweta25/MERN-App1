const express = require('express');
const { getDashboardStats } = require('../controllers/dashboardController');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// Admin only
router.get('/', auth(['admin']), getDashboardStats);

module.exports = router;
