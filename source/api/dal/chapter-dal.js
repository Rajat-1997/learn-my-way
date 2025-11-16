const Sequelize = require('sequelize');

class ChapterDal {
    constructor() {
        this._initModels();
        this._chapter = this._DB.getModels().getModel('chapter');
    }

    table() {
        return 'chapter';
    }

    _initModels() {
        this._models = {
            Chapter: require('../models/chapter')(Sequelize, Sequelize.DataTypes),
        };

        Object.keys(this._models).forEach(key => {
            if ('associate' in this._models[key]) {
                this._models[key].associate(this._models);
            }
        });
    }

    async createChapter(req_id, chapter_data, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._chapter.create(chapter_data, { 
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }   

    async updateChapter(req_id, chapter_data, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._chapter.update(chapter_data, {
                where,  
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }   

    async getChapter(req_id, where) {
        try {
            return this._chapter.findAll({
                where,  
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }

    async deleteChapter(req_id, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._chapter.destroy({
                where,  
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new ChapterDal();
