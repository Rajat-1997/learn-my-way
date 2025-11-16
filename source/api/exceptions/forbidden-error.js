const AppError = require('./app-error');

class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 403, 'ForbiddenError');
  }
}

module.exports = ForbiddenError;
