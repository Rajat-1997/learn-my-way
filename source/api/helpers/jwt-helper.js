const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_change_in_production';
const JWT_ACCESS_TOKEN_EXPIRATION = process.env.JWT_ACCESS_TOKEN_EXPIRATION || '1h';
const JWT_REFRESH_TOKEN_EXPIRATION = process.env.JWT_REFRESH_TOKEN_EXPIRATION || '7d';

// Function to create a JWT (access token by default)
const createToken = (payload, expiresIn = JWT_ACCESS_TOKEN_EXPIRATION) => {
    if (!process.env.JWT_SECRET) {
        console.warn('WARNING: JWT_SECRET not set in environment variables. Using fallback secret.');
    }
    return jwt.sign(payload, JWT_SECRET, { expiresIn: expiresIn });
};

// Function to create a refresh token
const createRefreshToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_REFRESH_TOKEN_EXPIRATION });
};

// Function to verify a JWT
const verifyToken = (token) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (error) {
        throw new Error('Invalid token');
    }
};

// Function to decode a JWT without verification
const decodeToken = (token) => {
    return jwt.decode(token);
};

module.exports = {
    createToken,
    createRefreshToken,
    verifyToken,
    decodeToken,
    JWT_ACCESS_TOKEN_EXPIRATION,
    JWT_REFRESH_TOKEN_EXPIRATION,
};