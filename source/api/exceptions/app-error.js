// errors/AppError.js
class AppError extends Error {
    constructor(message, statusCode, name = 'AppError') {
      super(message);
      this.statusCode = statusCode;
      this.name = name;
      Error.captureStackTrace(this, this.constructor);
    }
  }
  
  module.exports = AppError;
  