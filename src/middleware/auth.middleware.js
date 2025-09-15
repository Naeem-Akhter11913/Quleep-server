const jwt = require("jsonwebtoken");
const { ACCESS_TOKEN_SECRET_KEY, REFERECE_TOKEN_SECRET_KEY } = require("../config/config");

const authorizedUser = async (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];

        const token = authHeader && authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).send({
                status: false,
                message: 'Invalid token'
            });
        }
        // const userDetails = jwt.verify(token, ACCESS_TOKEN_SECRET_KEY);
        const userDetails = jwt.verify(token, REFERECE_TOKEN_SECRET_KEY);
        req.userDetails = userDetails
        next();
    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message || error
        })
    }
}

module.exports = authorizedUser