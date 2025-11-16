const helper = require('./helper.js');
const Redis = require('redis');

class RedisHelper {
    constructor() {
        this.config = helper.loadConfig();
        this.redis = new Redis(this.config.redis);
    }

    getRedis() {
        return this.redis;
    }

    async set(key, value, options = {}) {
        return this.redis.set(key, value, options);
    }

    async get(key, options = {}) {
        return this.redis.get(key, options);
    }

    async del(key, options = {}) {
        return this.redis.del(key, options);
    }
}

module.exports = new RedisHelper();