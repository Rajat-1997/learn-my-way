const classDal = require('../dal/class-dal.js');
const utils = require('../helpers/utils.js');
class ClassService {
    constructor() {
        this.classModel = require('../models/class.js');
    }

    async createClass(req_id, data) {
        try {
            const classData = {
                id: utils.generateUniqueId('CLS'),
                name: data.name,
                board: data.board
            }
            return classDal.createClass(classData);
        } catch (error) {
            throw error;
        }
    }

    async getClass(req_id, filters) {
        try {
            const where = {
                ...(filters.id && { id: filters.id }),
                ...(filters.name && { name: filters.name }),
                ...(filters.board && { board: filters.board })
            }
            return classDal.getClass(req_id, where);
        } catch (error) {
            throw error;
        }
    }

    async updateClass(id, data) {
        try {
            const classData = {
                name: data.name,
                board: data.board
            }
            return classDal.updateClass(id, classData);
        } catch (error) {
            throw error;
        }
    }
    
    async deleteClass(id) {
        try {
            return classDal.deleteClass(id);
        } catch (error) {
            throw error;
        }
    }
    
    
}
module.exports = new ClassService();