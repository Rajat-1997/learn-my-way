const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs'); // For password hashing
const authValidator = require('../validations/auth-validations.js'); // Import the validation class
const jwtHelper = require("../helpers/jwt-helper.js"); // Import the JWT helper
const helper = require("../helpers/helper.js");
const CustomError = require('../exceptions/app-error.js');
const HttpStatus = require('http-status').status;
const db = require('../../init-db.js'); // Adjust the path as necessary
const util = require('../helpers/utils.js');
const userDal = require('../dal/user-dal.js');
const redisHelper = require('../helpers/redis-helper.js');
const BadRequestError = require('../exceptions/bad-request-error.js');
const NotFoundError = require('../exceptions/not-found-error.js');
const AuthenticationError = require('../exceptions/authentication-error.js');
class AuthService {
    async signup(req) {
        // Call the validation method
        const validationErrors = authValidator.signupValidation();
        for (const validation of validationErrors) {
            await validation(req, {}, () => {});
        }

        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const formattedErrors = helper.formatValidationErrors(errors.array())
            throw new BadRequestError(formattedErrors);
        }

        const { name, email, phone, password, user_type } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const id = util.generateUniqueId("USR");

        let newUser = null;
        let User = db.modelInstances['User'];

        if (User) {
            try {
                newUser = await userDal.insert(req.id, {
                    id, 
                    username: name, 
                    email, 
                    phone, 
                    password: hashedPassword, 
                    user_type
                });
                console.log('New user created:', newUser);
            } catch (error) {
                throw new Error("Couldn't create a user", HttpStatus.INTERNAL_SERVER_ERROR, error.message);
            }
        } else {
            throw new Error("User model not found", HttpStatus.INTERNAL_SERVER_ERROR);
        }
        const logoutPin = util.generateUniqueId("PIN");
        const token = jwtHelper.createToken({ user_id: newUser.id, user_type: newUser.user_type, logout_pin: logoutPin });
        const refreshToken = jwtHelper.createRefreshToken({ user_id: newUser.id, user_type: newUser.user_type, logout_pin: logoutPin });
        
        // Store access token in Redis with TTL matching JWT expiration (1 hour = 3600 seconds)
        const accessTokenKey = `access:${newUser.id}:${logoutPin}`;
        await redisHelper.set(accessTokenKey, token, { EX: 3600 });
        
        // Store refresh token in Redis with longer TTL (7 days = 604800 seconds)
        const refreshTokenKey = `refresh:${newUser.id}:${logoutPin}`;
        await redisHelper.set(refreshTokenKey, refreshToken, { EX: 604800 });
        
        return { 
            message: `User created successfully: ${newUser.id}`, 
            token: token,
            refreshToken: refreshToken
        };
    }

    async login(req) {
        console.log(req.id);
        // Call the validation method
        const validationErrors = authValidator.loginValidation();
        for (const validation of validationErrors) {
            await validation(req, {}, () => {});
        }

        // Check for validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const formattedErrors = helper.formatValidationErrors(errors.array())
            throw new BadRequestError(formattedErrors);
        }

        const { username, password, user_type } = req.body;

        const user = await userDal.findByKey(req.id, { username }); // Use the correct query to find the user
        if (!user) {
            throw new NotFoundError('Invalid credentials');
        }

        // Compare the provided password with the stored hashed password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new AuthenticationError('Invalid credentials');
        }

        // Generate JWT access and refresh tokens
        const logoutPin = util.generateUniqueId("PIN");
        const token = jwtHelper.createToken({ user_id: user.id, username, user_type, logout_pin: logoutPin });
        const refreshToken = jwtHelper.createRefreshToken({ user_id: user.id, username, user_type, logout_pin: logoutPin });
        
        // Store access token in Redis with TTL matching JWT expiration (1 hour = 3600 seconds)
        const accessTokenKey = `access:${user.id}:${logoutPin}`;
        await redisHelper.set(accessTokenKey, token, { EX: 3600 });
        
        // Store refresh token in Redis with longer TTL (7 days = 604800 seconds)
        const refreshTokenKey = `refresh:${user.id}:${logoutPin}`;
        await redisHelper.set(refreshTokenKey, refreshToken, { EX: 604800 });
        
        return { 
            message: 'Login successful', 
            token,
            refreshToken
        };
    }

    async logout(req_id, req) {
        try {
            const token = req.headers.authorization.split(' ')[1];
            const decodedToken = jwtHelper.verifyToken(token);
            const logoutPin = decodedToken.logout_pin;
            const userId = decodedToken.user_id;
            
            // Delete both access and refresh tokens from Redis
            const accessTokenKey = `access:${userId}:${logoutPin}`;
            const refreshTokenKey = `refresh:${userId}:${logoutPin}`;
            
            await redisHelper.del(accessTokenKey);
            await redisHelper.del(refreshTokenKey);
            
            return { message: 'Logout successful' };
        } catch (error) {
            throw new AuthenticationError('Logout failed: ' + error.message);
        }
    }

    async validateToken(req) {
        const token = req.headers.authorization.split(' ')[1];
        const decodedToken = jwtHelper.verifyToken(token);
        const accessTokenKey = `access:${decodedToken.user_id}:${decodedToken.logout_pin}`;
        const redisToken = await redisHelper.get(accessTokenKey);
        return redisToken ? true : false;
    }

    async refreshToken(req) {
        try {
            const refreshToken = req.body.refreshToken;
            
            if (!refreshToken) {
                throw new BadRequestError('Refresh token is required');
            }
            
            // Verify the refresh token
            const decodedToken = jwtHelper.verifyToken(refreshToken);
            const userId = decodedToken.user_id;
            const logoutPin = decodedToken.logout_pin;
            
            // Check if refresh token exists in Redis
            const refreshTokenKey = `refresh:${userId}:${logoutPin}`;
            const storedRefreshToken = await redisHelper.get(refreshTokenKey);
            
            if (!storedRefreshToken || storedRefreshToken !== refreshToken) {
                throw new AuthenticationError('Invalid or expired refresh token');
            }
            
            // Generate new access token
            const newAccessToken = jwtHelper.createToken({ 
                user_id: userId, 
                username: decodedToken.username, 
                user_type: decodedToken.user_type, 
                logout_pin: logoutPin 
            });
            
            // Update access token in Redis
            const accessTokenKey = `access:${userId}:${logoutPin}`;
            await redisHelper.set(accessTokenKey, newAccessToken, { EX: 3600 });
            
            return { 
                message: 'Token refreshed successfully', 
                token: newAccessToken 
            };
        } catch (error) {
            if (error instanceof BadRequestError || error instanceof AuthenticationError) {
                throw error;
            }
            throw new AuthenticationError('Token refresh failed: ' + error.message);
        }
    }
}

module.exports = new AuthService(); // Ensure you export the class