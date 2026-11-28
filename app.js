const https = require('https')
const http = require('http')
const express = require('express')
const session = require('express-session')
const path = require('path')
const fs = require('fs')
const db = require('./db.js')
var key = fs.readFileSync(__dirname + '/certs/example.key');
var cert = fs.readFileSync(__dirname + '/certs/example.crt');
var options = {
  key: key,
  cert: cert
};

const app = express()
app.use(express.json())
app.use(express.urlencoded())

app.use(session({
    secret: 'secret-key-goes-here',
    resave: false,
    saveUninitialized: true
}))

const PORT = 8443
const IP = '192.168.0.33'
module.exports = IP

app.use(express.static(path.join(__dirname, "public")))

const partials = fileName => fs.readFileSync(path.join(__dirname, '/public/partials/', fileName), {encoding: 'utf8'})
const header = partials('header.html')
const footer = partials('footer.html')

function sendTemplatedFile(req, res, fileName, args) {
    let html = fs.readFileSync(path.join(__dirname, "public/html/", fileName), {encoding: 'utf8'})
    html = html.replace('<!--HEADER-->', header)
    html = html.replace('<!--FOOTER-->', footer)

    if (args) {
        let keys = Object.keys(args)
        keys.forEach(key => {
            html = html.replace(`${key}`, args[key])
        });
    }
    res.send(html)
}

module.exports = sendTemplatedFile

const productsRouter = app.use('/Products', require('./routes/products.js'))
const apiRouter = app.use('/api', require('./routes/api.js'))
const accountRouter = app.use('/Account', require('./routes/account.js'))



app.get('/', (req, res) => {
    console.log(req)
    console.log(req.isAuthenticated)
    console.log(req.isAdmin)
    sendTemplatedFile(req, res, "index.html")
})

var server = http.createServer(app);

server.listen(8080, () => {
    console.log("Listening at http://localhost:8080/")
})

var server = https.createServer(options, app);

server.listen(8443, () => {
    console.log(db.prepare('SELECT * FROM products').all())
    console.log("Listening at https://localhost:8443/")
})