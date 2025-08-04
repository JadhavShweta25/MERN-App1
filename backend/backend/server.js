require('dotenv').config({ path: './backend/.env' });

const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

console.log('ENV CHECK:', process.env.DB_USER, process.env.DB_PASSWORD);

// ✅ Mount authRoutes at /api/auth
app.use('/api/auth', require('./routes/authRoutes'));

// ✅ Mount userRoutes at /api/users (NOT at /api/auth again)
app.use('/api/users', require('./routes/userRoutes'));

app.use('/api/stores', require('./routes/storeRoutes'));
app.use('/api/ratings', require('./routes/ratingRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
