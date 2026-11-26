const express = require('express')
const path = require('path')
const Database = require('better-sqlite3')

const db = new Database(path.join(__dirname, "shop.db"))

const productStatement = 'CREATE TABLE IF NOT EXISTS products(product_id INTEGER PRIMARY KEY AUTOINCREMENT, product_name VARCHAR(64) NOT NULL UNIQUE, product_description VARCHAR(255) NOT NULL, product_price NUMBER NOT NULL, product_quantity NUMBER NOT NULL, product_category VARCHAR(16) NOT NULL)'
db.exec(productStatement)

const accountStatement = 'CREATE TABLE IF NOT EXISTS accounts(account_username VARCHAR(16) PRIMARY KEY, account_hashedPassword VARCHAR(36) NOT NULL, account_firstName VARCHAR(32) NOT NULL, account_lastName VARCHAR(32) NOT NULL)'
db.exec(accountStatement)

let count = db.prepare('SELECT COUNT(*) FROM products').get()['COUNT(*)']
console.log(count)
if (count === 0) {
    console.log("Run")
    let insert = db.prepare("INSERT INTO products(product_name, product_description, product_price, product_quantity, product_category) VALUES ('Item 1', 'Description 1', 49.99, 35, 'Category 1'), ('Item 2', 'Description 2', 279.99, 4, 'Category 2'), ('Item 3', 'Description 3', 49.99, 35, 'Category 1'), ('Item 4', 'Description 1', 49.99, 35, 'Category 1'), ('Item 5', 'Description 1', 49.99, 35, 'Category 1')")
    insert.run()
}

module.exports = db