const db = require('../config/db');

// Admin: Add new store
exports.addStore = (req, res) => {
  const { name, email, address, ownerId } = req.body;
  const sql = 'INSERT INTO stores (name, email, address, ownerId) VALUES (?, ?, ?, ?)';
  db.query(sql, [name, email, address, ownerId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: result.insertId, name, email, address, ownerId });
  });
};

exports.getStores = async (req, res) => {
  try {
    const { search, sortBy = 'name', order = 'ASC' } = req.query;

    let whereCondition = {};
    if (search) {
      whereCondition = {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } }
        ]
      };
    }

    const stores = await Store.findAll({
      where: whereCondition,
      order: [[sortBy, order.toUpperCase()]],
      include: [
        { model: User, as: 'owner', attributes: ['id', 'name', 'email'] },
        { model: Rating, attributes: ['rating'] }
      ]
    });

    const storesWithAvgRating = stores.map(store => {
      const ratings = store.Ratings.map(r => r.rating);
      const avgRating = ratings.length
        ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
        : 0;
      return { ...store.toJSON(), averageRating: avgRating };
    });

    res.json(storesWithAvgRating);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get single store by ID
exports.getStoreById = (req, res) => {
  const storeId = req.params.id;
  const sql = `
    SELECT s.*, u.name as ownerName, u.email as ownerEmail,
      ROUND(AVG(r.rating), 1) as averageRating
    FROM stores s
    LEFT JOIN users u ON s.ownerId = u.id
    LEFT JOIN ratings r ON s.id = r.storeId
    WHERE s.id = ?
    GROUP BY s.id
  `;
  db.query(sql, [storeId], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'Store not found' });
    res.json(results[0]);
  });
};
