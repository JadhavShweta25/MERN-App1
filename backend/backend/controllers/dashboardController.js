const User = require('../models/userModel');
const Store = require('../models/storeModel');
const Rating = require('../models/ratingModel');

// Admin: Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
