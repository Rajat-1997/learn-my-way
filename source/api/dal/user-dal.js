'use strict';
const { HTTPStatusError } = require('@freighttiger/rest/lib/http');
const utils = require('../helpers/helper');
const Sequelize = require('sequelize');

class UserDetailsDal {
    constructor() {
        this._initModels();
        this._userDetails = this._DB.getModels().getModel('user_details');
    }

    table() {
        return 'user';
    }

    _initModels() {
        this._models = {
            User: require('../models/user')(Sequelize, Sequelize.DataTypes),
        };

        Object.keys(this._models).forEach(key => {
            if ('associate' in this._models[key]) {
                this._models[key].associate(this._models);
            }
        });
    }

    async upsertData(req_id, obj, where, options = {}) {
        let row = await this.findByKey(req_id, where, options);
        let userId = null;
        if (row) {
            await this.update(req_id, obj, { "userId": row.userId }, options);
            userId = row.userId;
        } else {
            obj.userId = utils.generateUniqueId('USR');
            userId = await this.insert(req_id, obj, options);
        }
        return userId;
    }

    async insert(req_id, obj, options = {}) {
        let transaction = options.transaction || undefined;
        try {
            let user = await this._userDetails.create(obj, { transaction });
            return user.userId;
        } catch (e) {
            this._logger.error(`${req_id} Error in inserting into user_details table with payload ${JSON.stringify(obj)} and error ${e?.message} ${e?.stack}`);
            throw new HTTPStatusError(500, e.message);
        }
    }

    async findAllByKey(req_id, where, options = {}) {
        let transaction = options.transaction || undefined;
        try {
            return await this._userDetails.findAll({
                where: where,
                transaction,
                raw: true
            });
        } catch (err) {
            this._logger.error(err);
        }
    }

    async findByKey(req_id, where, options = {}) {
        let transaction = options.transaction || undefined;
        return await this._userDetails.findOne({
            where: where,
            order: [['createdAt', 'DESC']],
            transaction,
            raw: true,
            logging: console.log
        });
    }

    async update(req_id, obj, where, options = {}) {
        let transaction = options.transaction || undefined;
        try {
            return await this._userDetails.update(obj, {
                where,
                transaction
            });
        } catch (e) {
            this._logger.error(`${req_id} Error in updating user_details table where ${JSON.stringify(where)} and obj ${JSON.stringify(obj)} with error ${e?.message} and ${e.stack}`);
            throw new HTTPStatusError(500, e.message);
        }
    }
}

module.exports = new UserDetailsDal();