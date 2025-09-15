const express = require('express');
const authorizedUser = require('../middleware/auth.middleware');
const apiKeyMiddleware = require('../middleware/apikey.middleware');
const { registerUser, loginUser, logoutUser, generateReferenceToken } = require('../controller/auth.controller');

const route = express.Router();


route.post('/register', registerUser);
route.post('/login', loginUser);
route.post('/logout', apiKeyMiddleware, authorizedUser, logoutUser);

route.get('/referesh-token', apiKeyMiddleware, generateReferenceToken);

module.exports = route;