const db = require('../../init-db.js'); // Adjust the path as necessary
const { validationResult } = require('express-validator');
const helper = require('../helpers/helper.js');

class ClassController {
    async createClass(req, res) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const {name, board } = req.body;
        const id = helper.generateUniqueId('CLS');

        try {
            let Class = db.modelInstances['Class'];
            const newClass = await Class.create({ id, name, board });
            res.status(201).json({ message: 'Class created successfully', class: newClass });
        } catch (error) {
            res.status(500).json({ message: 'Error creating class', error: error.message });
        }
    }

    async getClass(req, res) {
        const { id } = req.params;

        try {
            const classData = await db.Class.findByPk(id);
            if (!classData) {
                return res.status(404).json({ message: 'Class not found' });
            }
            res.status(200).json(classData);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving class', error: error.message });
        }
    }

    async updateClass(req, res) {
        const { id } = req.params;
        const { name, board } = req.body;

        try {
            const classData = await db.Class.findByPk(id);
            if (!classData) {
                return res.status(404).json({ message: 'Class not found' });
            }

            classData.name = name || classData.name;
            classData.board = board || classData.board;
            await classData.save();

            res.status(200).json({ message: 'Class updated successfully', class: classData });
        } catch (error) {
            res.status(500).json({ message: 'Error updating class', error: error.message });
        }
    }

    async deleteClass(req, res) {
        const { id } = req.params;

        try {
            const classData = await db.Class.findByPk(id);
            if (!classData) {
                return res.status(404).json({ message: 'Class not found' });
            }

            await classData.destroy();
            res.status(200).json({ message: 'Class deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting class', error: error.message });
        }
    }
}

module.exports = new ClassController();