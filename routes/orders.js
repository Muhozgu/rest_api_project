// routes/orders.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const auth = require('../middleware/auth');
const router = express.Router();
const dbPath = path.join(__dirname, '..', 'data', 'db.json');

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}
function writeDB(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

// GET /orders - requires auth
router.get('/', auth(true), (req, res, next) => {
  const db = readDB();
  // Simulate B2B: only return orders for the mock user
  res.json(db.orders.filter(o => o.userId === req.user.id));
});

// POST /orders - create an order, requires auth
router.post('/', auth(true), (req, res, next) => {
  const { items } = req.body;
  if (!items || !Array.isArray(items) || items.length === 0) {
    const err = new Error('Missing or invalid field: items');
    err.status = 400;
    return next(err);
  }

  const db = readDB();

  // Simulate a server error for specific input to test 500 handling
  if (items.some(i => i.productId === 'trigger-500')) {
    const err = new Error('Simulated internal server error');
    err.status = 500;
    return next(err);
  }

  const order = {
    id: uuidv4(),
    userId: req.user.id,
    items,
    total: items.reduce((acc, it) => acc + (it.price || 0), 0),
    createdAt: new Date().toISOString()
  };
  db.orders.push(order);
  writeDB(db);
  res.status(201).json(order);
});

module.exports = router;
