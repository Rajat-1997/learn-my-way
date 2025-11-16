const crypto = require('crypto');

const sendResponse = (res, statusCode, data, message = null) => {
    const isSuccess = statusCode >= 200 && statusCode < 300;
    const response = {
        statusCode: statusCode,
        status: isSuccess ? 'success' : 'error',
        data: data || null,
        message: message || (isSuccess ? 'Request was successful' : 'An error occurred'),
    };

    res.status(statusCode).json(response);
};

const formatValidationErrors = (errors) => {
    return errors.map(error => ({
        field: error.path,
        message: error.msg,
        value: error.value || null,
    }));
};


const loadConfig = () => {
    const path = require('path');
    const filePath = path.resolve(__dirname, '../../') +  '/conf/config.json';
    const fs = require('fs'); 
    require('dotenv').config();

    const config = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const env = process.env.NODE_ENV || 'development';

    const selectedConfig = config[env];
    if (!selectedConfig) {
      throw new Error(`Config for environment '${env}' not found`);
    }
    
    // Override with environment variables if they exist
    if (process.env.PORT) {
        selectedConfig.server.port = parseInt(process.env.PORT);
    }
    if (process.env.MONGODB_URI) {
        selectedConfig.mongodb.uri = process.env.MONGODB_URI;
    }
    if (process.env.REDIS_HOST) {
        selectedConfig.redis.host = process.env.REDIS_HOST;
    }
    if (process.env.REDIS_PORT) {
        selectedConfig.redis.port = parseInt(process.env.REDIS_PORT);
    }
    if (process.env.REDIS_PASSWORD) {
        selectedConfig.redis.password = process.env.REDIS_PASSWORD;
    }
    if (process.env.POSTGRES_HOST) {
        selectedConfig.postgres.db.host = process.env.POSTGRES_HOST;
    }
    if (process.env.POSTGRES_PORT) {
        selectedConfig.postgres.db.port = parseInt(process.env.POSTGRES_PORT);
    }
    if (process.env.POSTGRES_USER) {
        selectedConfig.postgres.db.user = process.env.POSTGRES_USER;
    }
    if (process.env.POSTGRES_PASSWORD) {
        selectedConfig.postgres.db.pass = process.env.POSTGRES_PASSWORD;
    }
    if (process.env.POSTGRES_DB) {
        selectedConfig.postgres.db.name = process.env.POSTGRES_DB;
    }
    if (process.env.POSTGRES_ERASE_DATA !== undefined) {
        selectedConfig.postgres.db.erase_data = process.env.POSTGRES_ERASE_DATA === 'true';
    }
    
    console.log(`Configuration loaded for environment: ${env}`);
    return selectedConfig;
}

const authenticate = async (req, res, next) => {
    const jwtHelper = require('./jwt-helper.js');
    const redisHelper = require('./redis-helper.js');
    const token = req.headers['authorization']?.split(' ')?.[1];
    
    if (!token) {
        return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }
    
    try {
        // Verify JWT signature and expiration
        jwtHelper.verifyToken(token);
        const decoded = jwtHelper.decodeToken(token);
        
        // Verify token exists in Redis (not logged out)
        const accessTokenKey = `access:${decoded.user_id}:${decoded.logout_pin}`;
        const storedToken = await redisHelper.get(accessTokenKey);
        
        if (!storedToken || storedToken !== token) {
            return res.status(401).json({ message: 'Unauthorized: Token has been revoked or expired' });
        }
        
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized: Invalid token', error: error.message });
    }
}

// Authorization middleware - checks if user has required role
const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Unauthorized: No user context' });
        }
        
        if (!req.user.user_type) {
            return res.status(403).json({ message: 'Forbidden: No user role found' });
        }
        
        if (!allowedRoles.includes(req.user.user_type)) {
            return res.status(403).json({ 
                message: `Forbidden: Requires one of the following roles: ${allowedRoles.join(', ')}` 
            });
        }
        
        next();
    };
};

const generateRequestId = (seed) => {
    if (!seed) seed = crypto.randomUUID()?.split('-')?.[0]?.toUpperCase();
    return `REQ:${seed}:${Date.now()}`;
};


module.exports = {
    sendResponse,
    formatValidationErrors,
    loadConfig,
    authenticate,
    authorize,
    generateRequestId
};
