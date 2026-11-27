const db = require('../db.js')
const express = require('express')
const sendTemplatedFile = require('../app.js')

const router = express.Router()

router.get('/products', (req, res) => {
    const { minPrice, maxPrice, search, category } = req.query
    console.log(minPrice, maxPrice, search, category)
    console.log(req.query)
    
    let results = db.prepare('SELECT * FROM products').all()
    console.log(results)

    console.log("minPrice:", minPrice)
    if (minPrice & Number(minPrice) > 0) {
        results = results.filter((product) => product.product_price > Number(minPrice))
        console.log("1",results)
    }
    console.log("maxPrice:", maxPrice)
    if (maxPrice & Number(maxPrice) > 0) {
        results = results.filter((product) => product.product_price < Number(maxPrice))
        console.log("2",results)
    }
    console.log("search:", search)
    if (search != "undefined"  && search != undefined) {
        results = results.filter((product) => product.product_name.includes(search))
        console.log("3",results)
    }
    console.log("category:", category)
    if (category != "all" && category != undefined) {
        results = results.filter((product) => product.product_category == category)
        console.log("4",results)
    }


    res.json(results)
})


router.get('/products/categories', (req, res) => {
    console.log("HIT")
    console.log(db.prepare('SELECT DISTINCT product_category FROM products').all())
    res.json(db.prepare('SELECT DISTINCT product_category FROM products').all())
})

router.get('/products/:id', (req, res) => {
    const { id } = req.params
    res.json(db.prepare('SELECT * FROM products where product_id = ?').all(id))
})



module.exports = router