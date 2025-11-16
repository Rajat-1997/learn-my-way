const { Client } = require('pg');  // PostgreSQL Client
const mongoose = require('mongoose');  // MongoDB
const express = require('express');  // Express HTTP Server
require('dotenv').config();
const bodyParser = require('body-parser');
const { Sequelize } = require('sequelize'); 
const HELPER = require('./api/helpers/helper.js');



class Application {

  constructor() {
    console.log("...inside construtor");
    this._config = HELPER.loadConfig()  // Load configuration
    this.mongoose = null;
  }
  

  async _initMongoDB() {
    const mongoose = require('mongoose');
    try {
      await mongoose.connect(this._config.mongodb.uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`MongoDB connected successfully.`);
    } catch (err) {
      console.log(err);
      console.error(`Failed to connect MongoDB:`, err);
    }
  }

  async _initHTTPServer() {
    const app = express();
    const authRouter = require('./application-router.js').router;
    app.use(bodyParser.json());
    app.use((req, res, next) => {
      req.id = HELPER.generateRequestId();
      next();
    });
    app.use("/auth", authRouter);
    app.use(HELPER.authenticate);
    app.use("/api", require('./generic-router.js').router);

    app.use("/ready", (req, res) => {
        return res.status(200).json({ status: "up" });
    });
    app.listen(this._config.server.port, () => {
      console.log(`Server running on port ${this._config.server.port}`);
    });
  }

  async _initRedis() {
    const redisHelper = require('./api/helpers/redis-helper.js');
    this.redis = redisHelper.getRedis();
  }

  async start() {
    console.log('Starting Application...');
    try {  
      await this._initMongoDB();  
      await this._initRedis();
      await this._initHTTPServer();     
    } catch (error) {
      console.error('Error during initialization:', error);
    }
  }
  
}

const appInstance = new Application();
appInstance.start();

module.exports = appInstance;
