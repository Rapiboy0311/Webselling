const express = require('express');
const mysql = require('mysql2/promise');
const multer = require('multer');

const router = express.Router();

// MYSQL CONNECTION
const db = mysql.createPool({
  host: '127.0.0.1',
  user: 'Capstone2',
  password: 'Capstone2024',
  database: 'WebSelling'
});

// FILE UPLOAD (IMAGE)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// ADD PRODUCT (UPDATED)
router.post('/add-product', upload.single('image'), async (req, res) => {
  const { name, price, description, demo_link, download_link } = req.body;

  if (!name || !price || !description || !req.file) {
    return res.status(400).send('Missing required fields');
  }

  try {
    const image = req.file.filename;

    const sql = `
      INSERT INTO products 
      (name, price, description, image, demo_link, download_link)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    await db.execute(sql, [
      name,
      price,
      description,
      image,
      demo_link,
      download_link
    ]);

    res.send('Product added successfully');
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error');
  }
});

// GET PRODUCTS
router.get('/products', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM products');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
