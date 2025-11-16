const Sequelize = require('sequelize');
const path = require('path');
const HELPER = require("./api/helpers/helper.js");


class Database {
  constructor() {
    if(Database.instance) {
      return Database.instance;
    }
    this.config = HELPER.loadConfig();
    this.sequelize = this.createSequelize();
    
    this.models = [
      'User',
      'Test',
      'Chapter',
      'Question',
      'Class',
      'Subject',
      'Topic'
    ];
    this.modelInstances = {};
    this.loadModels()
    Database.instance = this;
  }

  async _initPostgres() {
    try {
      await this.sequelize.authenticate(); // Use Sequelize's authenticate method
      console.log(`PostgreSQL connected successfully.`);

      await this.sequelize.sync({force: this.config.postgres.db.erase_data}); // Drop and recreate tables
      console.log('Database synced successfully.');

    } catch (err) {
      console.error(`Failed to connect to PostgreSQL:`, err);
    }
  }

  createSequelize() {
    const config = this.config.postgres.db;
    this.sequelize = new Sequelize(config.name, config.user, config.pass, {
        host: config.host,
        dialect: 'postgres', // Change to 'mysql' if switching to MySQL
        port: config.port,
      });
    return this.sequelize;
  }

  // Method to load models dynamically
  loadModels() {
    this.models.forEach((model) => {
        const modelPath = path.join(__dirname, `./models/${model.toLowerCase()}.js`); // Adjust the path as necessary
        this.modelInstances[model] = require(modelPath)(this.sequelize, Sequelize.DataTypes);
    });
  }

  // Method to get a model instance
  getModel(modelName) {
    return this.modelInstances[modelName];
  }

  // Method to close the database connection
  async closeConnection() {
    try {
      await this.sequelize.close();
      console.log("Database connection closed.");
    } catch (err) {
      console.error("Error closing connection:", err);
    }
  }

  getModels() {
    return this.models;
  }
}

const db = new Database();
  
(async () => {
    await db._initPostgres(); // Ensure this is awaited
})();

module.exports = db;