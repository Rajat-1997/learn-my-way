const express = require('express');
const router = express.Router();
const authController = require('./api/controllers/auth-controller');
const helper = require('./api/helpers/helper');
const { loginLimiter, signupLimiter, refreshTokenLimiter, generalAuthLimiter } = require('./api/helpers/rate-limiter');



class ApplicationRouter {

    constructor() {
        this.router = router;
        this.setupRoutes();
    }

    setupRoutes() {
        // Apply general rate limiter to all auth routes
        this.router.use(generalAuthLimiter);
        
        // Public routes with specific rate limiters
        this.router.post('/signup', signupLimiter, (req, res) => authController.signup(req, res));
        this.router.post('/login', loginLimiter, (req, res) => authController.login(req, res));
        this.router.post('/refresh', refreshTokenLimiter, (req, res) => authController.refreshToken(req, res));
        
        // Protected routes (require authentication)
        this.router.post('/logout', helper.authenticate, (req, res) => authController.logout(req, res));
    }

}

module.exports = new ApplicationRouter();



