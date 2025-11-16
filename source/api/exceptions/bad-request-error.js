const AppError = require('./app-error');

class BadRequestError extends AppError {
  constructor(message = 'Bad Request') {
    super(message, 400, 'BadRequestError');
  }
}

module.exports = BadRequestError;
