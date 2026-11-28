const db = require('../db.js')
const express = require('express')
const sendTemplatedFile = require('../app.js')
var { isAuthenticated, isAdmin } = require('../auth.js')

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

router.get('/products/ids', (req, res) => {
    console.log("HIT")
    console.log(db.prepare('SELECT DISTINCT product_category FROM products').all())
    res.json(db.prepare('SELECT product_id FROM products').all())
})



router.post('/products/', isAdmin, (req, res) => {
    const {productName, productDescription, productCategory, productPrice, productStock} = req.body
    console.log("ADD")
    console.log(productName, productDescription, productCategory, productPrice, productStock)
    // Validation

    stmt = db.prepare(`INSERT INTO products (product_name, product_description, product_price, product_quantity, product_category) VALUES (?, ?, ?, ?, ?)`)

    try {
        stmt.run(productName, productDescription, productPrice, productStock, productCategory)
        console.log("SUCCESSFUL")
        return res.status(200).json({error: 'Successfully created product.'})
    }
    catch (error) {
        if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(409).json({error: 'A product already exists with this name.'})
        }
        console.log("HERE")
        return res.status(409).json({error: 'Error creating product.'})
    }
})

router.get('/products/:id', (req, res) => {
    console.log("HIT HERE")
    const { id } = req.params
    res.json(db.prepare('SELECT * FROM products where product_id = ?').all(id))
})

router.put('/products/:id', (req, res) => {
    console.log("REACHED")
    const { id } = req.params
    const {productName, productDescription, productCategory, productPrice, productStock} = req.body
    console.log(productName)
    console.log(db.prepare('SELECT * FROM products where product_name = ?').all(productName))
    const stmt = db.prepare(`UPDATE products
        SET product_name = ?,
        product_description = ?,
        product_category = ?,
        product_price = ?,
        product_quantity = ?
        WHERE product_id = ?`)
    stmt.run(productName, productDescription, productCategory, productPrice, productStock, id)
    
})

router.delete('/products/:id', (req, res) => {
    const stmt = db.prepare(`DELETE FROM products WHERE product_id = ?`)
    const result = stmt.run(req.params.id)
    if (result.changes === 0) {
        return res.status(404).json({error: 'No product found with that ID.'})
    }
    else {
        return res.status(200).json({error: 'Successfully deleted.'})
    }
    
    
})



module.exports = router