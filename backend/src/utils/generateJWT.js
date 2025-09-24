const jwt = require("jsonwebtoken");
require("dotenv").config();

const generateJWT = (email) => {
    try {
        const payload = { email };

        const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1h" });
        return token;
    } catch (error) {
        console.error("error", error);
        return null;
    }
}

module.exports = generateJWT;