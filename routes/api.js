const db = require('../db.js')
const express = require('express')
const sendTemplatedFile = require('../app.js')

const router = express.Router()

router.get('/products', (req, res) => {
    res.json(db.prepare('SELECT * FROM products').all())
})

router.get('/products/categories', (req, res) => {
    res.json(db.prepare('SELECT DISTINCT product_category FROM products').all())
})

module.exports = router