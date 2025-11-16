const Sequelize = require('sequelize');

class ClassDal {
    constructor() {
        this._initModels();
        this._class = this._DB.getModels().getModel('class');
    }

    table() {
        return 'class';
    }

    _initModels() {
        this._models = {
            Class: require('../models/class')(Sequelize, Sequelize.DataTypes),
        };

        Object.keys(this._models).forEach(key => {
            if ('associate' in this._models[key]) {
                this._models[key].associate(this._models);
            }
        });
    }   

    async createClass(class_data, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._class.create(class_data, { 
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }   

    async updateClass(req_id, class_data, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._class.update(class_data, { 
                where,
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }

    async getClass(req_id, where) {
        try {
            return this._class.findAll({
                where,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }

    async deleteClass(req_id, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._class.destroy({
                where,
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new ClassDal();
