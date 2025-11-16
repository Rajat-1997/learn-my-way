const authService = require('../services/auth-service.js');
const helper = require('../helpers/helper.js');
const httpResponseHelper = require('../helpers/http-response-helper.js');
const HttpStatus = require('http-status').status;


class AuthController {

    async signup(req, res) {
        try {
            const result = await authService.signup(req);
            return helper.sendResponse(res, 201, result, "User created successfully");
        } catch (error) {
            return helper.sendResponse(res, error.statusCode || 500, error.data, error.message);
        }
    }

    async login(req, res) {
        try {
            const result = await authService.login(req);
            return helper.sendResponse(res, HttpStatus.OK, result, "User logged in successfully");
        } catch (error) {
            return helper.sendResponse(res, error.statusCode || 500, error.data, error.message);
        }
    }

    async logout(req, res) {
        try {
            const result = await authService.logout(req.id, req);
            return helper.sendResponse(res, HttpStatus.OK, result, "User logged out successfully");
        } catch (error) {
            return helper.sendResponse(res, error.statusCode || 500, error.data, error.message);
        }
    }

    async refreshToken(req, res) {
        try {
            const result = await authService.refreshToken(req);
            return helper.sendResponse(res, HttpStatus.OK, result, "Token refreshed successfully");
        } catch (error) {
            return helper.sendResponse(res, error.statusCode || 401, error.data, error.message);
        }
    }
}

module.exports = new AuthController();