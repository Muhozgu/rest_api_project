// routes/products.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const dbPath = path.join(__dirname, '..', 'data', 'db.json');

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

// GET /products
router.get('/', (req, res, next) => {
  const db = readDB();
  res.json(db.products);
});

// GET /products/:id
router.get('/:id', (req, res, next) => {
  const db = readDB();
  const p = db.products.find(x => x.id === req.params.id);
  if (!p) {
    const err = new Error('Product not found');
    err.status = 404;
    return next(err);
  }
  res.json(p);
});

module.exports = router;
