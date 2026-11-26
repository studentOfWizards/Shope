const express = require('express')
const sendTemplatedFile = require('../app.js')

const router = express.Router()

router.get('/', (req, res) => {
    sendTemplatedFile(req, res, "products.html")
})

module.exports = router