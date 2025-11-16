const AppError = require('./app-error');

class AuthenticationError extends AppError {
  constructor(message = 'Authentication Error') {
    super(message, 401, 'AuthenticationError');
  }
}

module.exports = AuthenticationError;
