'use strict';
const Sequelize = require('sequelize');
class SubjectDal {
    constructor() {
        this._initModels();
        this._subject = this._DB.getModels().getModel('subject');
    }

    table() {
        return 'subject';
    }

    _initModels() {
        this._models = {
            Subject: require('../models/subject')(Sequelize, Sequelize.DataTypes),
        };

        Object.keys(this._models).forEach(key => {
            if ('associate' in this._models[key]) {
                this._models[key].associate(this._models);
            }
        });
    }

    async createSubject(req_id, subject_data, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._subject.create(subject_data, {
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }

    async updateSubject(req_id, subject_data, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._subject.update(subject_data, {
                where,
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }

    async getSubjects(req_id, where) {
        try {
            return this._subject.findAll({
                where,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }

    async deleteSubject(req_id, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._subject.destroy({
                where,
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }
    
    
}

module.exports = new SubjectDal();