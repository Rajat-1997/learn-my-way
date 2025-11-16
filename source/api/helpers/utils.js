const crypto = require('crypto');
class Utils {
    constructor() {
        
    }

    generateUniqueId(entity) {
        return `${entity}-${crypto.randomUUID()}`;
    }

    generateRequestId(seed) {
        if (!seed) seed = crypto.randomUUID()?.split('-')?.[0]?.toUpperCase();
        return `REQ:${seed}:${Date.now()}`;
    }
    
}

module.exports = new Utils();