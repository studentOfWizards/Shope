const db = require('../db.js')
const express = require('express')
const sendTemplatedFile = require('../app.js')

const router = express.Router()

function isAdmin(req, res, next) {
    console.log("RSA", req.session.admin)
    if (req.session.admin) {console.log("IS ADMIN"); next()}
    else {console.log("NOT ADMIN"); next('route')}
}


router.get('/', isAdmin, (req, res) => {
    sendTemplatedFile(req, res, "adminProducts.html")
})

router.get('/', (req, res) => {
    sendTemplatedFile(req, res, "products.html")
})

router.get('/Add', isAdmin, (req, res) => {
    sendTemplatedFile(req, res, "adminAddProduct.html")
})

router.get('/Add', (req, res) => {
    console.log("THERE")
    res.redirect('/Products')
    console.log("B2PFG")
})

// router.post('/Add', isAdmin, (req, res) => {
//     const {productName, productDescription, productCategory, productPrice, productStock} = req.body
//     console.log("ADD")
//     console.log(productName, productDescription, productCategory, productPrice, productStock)
//     // Validation

//     stmt = db.prepare(`INSERT INTO products (product_name, product_description, product_price, product_quantity, product_category) VALUES (?, ?, ?, ?, ?)`)

//     try {
//         stmt.run(productName, productDescription, productPrice, productStock, productCategory)
//         console.log("SUCCESSFUL")
//     }
//     catch (error) {
//         if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
//             return res.status(409).json({error: 'A product already exists with this name.'})
//         }
//         console.log("HERE")
//         return res.status(409).json({error: 'Error creating product.'})
//     }
// })

// router.post('/Add', isAdmin, (req, res) => {
//     console.log("HERE")
//     res.redirect('/Products')
//     console.log("B2PFP")
// })

router.get('/Delete', isAdmin, (req, res) => {
    sendTemplatedFile(req, res, "adminDeleteProduct.html")
})

router.get('/Delete', (req, res) => {
    console.log("THERE")
    res.redirect('/Products')
    console.log("B2PFG")
})

router.get('/Edit', isAdmin, (req, res) => {
    sendTemplatedFile(req, res, "adminEditProduct.html")
})

router.get('/Edit', (req, res) => {
    console.log("THERE")
    res.redirect('/Products')
    console.log("B2PFG")
})

module.exports = router