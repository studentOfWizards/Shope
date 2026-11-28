const express = require('express')
const bcrypt = require('bcrypt')

const db = require('../db.js')
const sendTemplatedFile  = require('../app.js')
var { isAuthenticated, isAdmin } = require('../auth.js')
console.log(isAuthenticated)
const router = express.Router()


// Account Routes

router.get('/', isAuthenticated, (req, res) => {
    sendTemplatedFile(req, res, "account.html")
})

router.get('/', (req, res) => {
    res.redirect('/Account/Login')
})


// Register  Routes

router.get('/Register', isAuthenticated, (req, res) => {
    res.redirect('/Account')
})

router.get('/Register', (req, res) => {
    sendTemplatedFile(req, res, "register.html")
})

router.post('/Register', async (req, res) => {
    const { firstName, lastName, username, password } = req.body
    returnInputError = ''
    if (firstName.trim().length < 1) {
        returnInputError += 'Invalid first name. Minimum length of 1 required.\n'
    }
    if (lastName.trim().length < 1) {
        returnInputError += 'Invalid last name. Minimum length of 1 required.\n'
    }
    if (username.trim().length < 4 || username.trim().length > 16) {
        returnInputError += 'Invalid username. Minimum length of 4, maximum length of 16 required.\n'
    }
    if (password.trim().length < 4 || password.trim().length > 64) {
        returnInputError += 'Invalid password. Minimum length of 4, maximum length of 64 required..\n'
    }

    if (returnInputError != '') {
        return res.status(400).json({error: returnInputError})
    }

    const stmtUsernameInUse = db.prepare(`
        SELECT *
        FROM customers
        WHERE customer_username = ?`)
    
    const customer = stmtUsernameInUse.get(username)
    console.log(customer)

    if (customer) {
        return res.status(403).json({error: 'An account with that username already exists. Please try again.'})
    }
    const stmtCreateAccount = db.prepare(`
        INSERT INTO customers (customer_username, customer_firstName, customer_lastName, customer_hashedPassword)
        VALUES (?, ?, ?, ?)`)
    console.log(password)
    const hashedPassword = await bcrypt.hash(password, 12)
    console.log("HP", hashedPassword)
    stmtCreateAccount.run(username, firstName, lastName, hashedPassword)
    res.redirect('/Account/Login')
    return
})

// AdminLogin Routes

router.get('/AdminLogin', isAuthenticated, (req, res) => {
    res.redirect('/Account')
})

router.get('/AdminLogin', (req, res) => {
    sendTemplatedFile(req, res, "adminLogin.html")
})

router.post('/AdminLogin', async (req, res) => {
    console.log(req.body)
    const {username, password} = req.body

    if (username.length === 0 || password.length === 0) {
        return res.status(401).json({error: 'Please enter all required information.'})
    }
    console.log(username, password)
    console.log(db.prepare('SELECT * FROM admins').all())
    const stmt = db.prepare('SELECT * FROM admins WHERE admin_username = ?');
    const adminUser = stmt.all(username);
    if (adminUser.length === 0) {
        return res.status(401).json({error: 'No account found with that username.'})
    }
    else {
        const match = await bcrypt.compare(password, adminUser[0].admin_hashedPassword)
        if (match) {
            req.session.user = adminUser[0].admin_username
            req.session.admin = true
            res.redirect('/Account')
        }
        else {
            return res.status(401).json({error: 'Incorrect username or password.'})
        }
    }
    }
)

// Login Routes

router.get('/Login', isAuthenticated, (req, res) => {
    res.redirect('/Account')
})

router.get('/Login', (req, res) => {
    sendTemplatedFile(req, res, "login.html")
})

router.post('/Login', async (req, res) => {
    console.log("HERE", req.body)
    const {username, password} = req.body
    console.log(username, password)
    if (username.length === 0 || password.length === 0) {
        return res.status(400).json({error: 'Please enter all required information.'})
    }
    console.log(username, password)
    console.log(db.prepare('SELECT * FROM customers').all())
    const stmt = db.prepare('SELECT * FROM customers WHERE customer_username = ?');
    const customer = stmt.all(username);
    if (customer.length === 0) {
        return res.status(404).json({error: 'No account found with that username.'})
    }
    else {
        const match = await bcrypt.compare(password, customer[0].customer_hashedPassword)
        if (match) {
            req.session.user = customer[0].customer_username
            req.session.admin = false
            res.redirect('/Account')
        }
        else {
            return res.status(404).json({error: 'Invalid username or password.'})
        }
    }
})

module.exports = router


//console.log(db.prepare('SELECT * from accounts').all())
