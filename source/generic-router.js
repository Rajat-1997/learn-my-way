const express = require('express');
const router = express.Router();

const classController = require('./api/controllers/classController');
const subjectController = require('./api/controllers/subjectController');


class GenericRouter {

    constructor() {
        this.router = router;
        this.setupRoutes();
    }

    setupRoutes() {
        this.router.post('/class', (req, res) => classController.createClass(req, res));
        this.router.get('/class', (req, res) => classController.getClass(req, res));
        this.router.put('/class/:id', (req, res) => classController.updateClass(req, res));
        this.router.delete('/class/:id', (req, res) => classController.deleteClass(req, res));
    }

}

module.exports = new GenericRouter();



