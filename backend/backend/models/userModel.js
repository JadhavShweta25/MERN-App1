const db = require('../config/db'); // mysql2 connection

// CREATE: Add new user
const createUser = (userData, callback) => {
  const { name, email, password, address, role = 'user' } = userData;
  const query = `INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)`;
  db.query(query, [name, email, password, address, role], callback);
};

// READ: Get user by email
const getUserByEmail = (email, callback) => {
  const query = `SELECT * FROM users WHERE email = ?`;
  db.query(query, [email], callback);
};

// READ: Get user by ID
const getUserById = (id, callback) => {
  const query = `SELECT * FROM users WHERE id = ?`;
  db.query(query, [id], callback);
};

// READ: Get all users (optional filter by role)
const getAllUsers = (role, callback) => {
  let query = `SELECT * FROM users`;
  let values = [];

  if (role) {
    query += ` WHERE role = ?`;
    values.push(role);
  }

  db.query(query, values, callback);
};

// EXPORT functions
module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  getAllUsers
};
