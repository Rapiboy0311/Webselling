const express = require('express');
const mysql = require('mysql2/promise');

const router = express.Router();

// MYSQL CONNECTION POOL
const db = mysql.createPool({
  host: '127.0.0.1',
  user: 'Capstone2',
  password: 'Capstone2024',
  database: 'business_site'
});

// =====================
// VIEW PRODUCTS (JSON)
// =====================
router.get('/api/products', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT name, price, stock FROM products ORDER BY name'
    );

    res.json(rows); // 👈 IMPORTANT: JSON response
  } catch (err) {
    console.error('DB ERROR:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

module.exports = router;
