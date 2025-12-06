// routes/users.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const dbPath = path.join(__dirname, '..', 'data', 'db.json');

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
}

function writeDB(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

// create user (no auth for simplicity)
router.post('/', (req, res, next) => {
  const { name } = req.body;
  if (!name) {
    const err = new Error('Missing field: name');
    err.status = 400;
    return next(err);
  }
  const db = readDB();
  const newUser = { id: uuidv4(), name };
  db.users.push(newUser);
  writeDB(db);
  res.status(201).json(newUser);
});

module.exports = router;
