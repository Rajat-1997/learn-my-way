const Sequelize = require('sequelize');

class QuestionDal {
    constructor() {
        this._initModels();
        this._question = this._DB.getModels().getModel('question');
    }

    table() {
        return 'question';
    }

    _initModels() {
        this._models = {
            Question: require('../models/question')(Sequelize, Sequelize.DataTypes),
        };

        Object.keys(this._models).forEach(key => {
            if ('associate' in this._models[key]) {
                this._models[key].associate(this._models);
            }
        });
    }

    async createQuestion(req_id, question_data, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._question.create(question_data, {
                transaction,
                raw: true
            }); 
        } catch (error) {
            throw error;
        }
    }   

    async updateQuestion(req_id, question_data, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._question.update(question_data, {
                where,  
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }       

    async getQuestions(req_id, where) {
        try {
            return this._question.findAll({
                where,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }

    async deleteQuestion(req_id, where, options = {}) {
        const transaction = options.transaction || undefined;
        try {
            return this._question.destroy({
                where,
                transaction,
                raw: true
            });
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new QuestionDal();