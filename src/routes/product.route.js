const express = require('express');
const authorizedUser = require('../middleware/auth.middleware');
const apiKeyMiddleware = require('../middleware/apikey.middleware');
const { createProduct, getAllProducts } = require('../controller/product.controller');

const route = express.Router();

route.post('/create-product', apiKeyMiddleware, authorizedUser, createProduct)
route.get('/get-product', apiKeyMiddleware, authorizedUser, getAllProducts)

module.exports = route;