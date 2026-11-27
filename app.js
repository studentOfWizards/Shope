const express = require('express')
const path = require('path')
const fs = require('fs')


const app = express()
app.use(express.json())
app.use(express.urlencoded())

const PORT = 3000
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
    sendTemplatedFile(req, res, "index.html")
})

app.listen(PORT, () => {
    console.log("Listening at http://localhost:3000/")
})