# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased] - 2025-11-16

### 🔒 Security Improvements

#### Added
- **Environment Variables Configuration**
  - JWT_SECRET now loaded from environment variables instead of hardcoded value
  - All sensitive configuration can be overridden via environment variables
  - Created `.env.example` template and `ENV_SETUP.md` guide
  - Added `.gitignore` to prevent committing sensitive files

- **Refresh Token System**
  - Implemented refresh token mechanism with 7-day expiration
  - Access tokens (1hr) can be refreshed without re-login
  - New `POST /auth/refresh` endpoint
  - Both access and refresh tokens stored in Redis with proper TTLs

- **Rate Limiting**
  - Added `express-rate-limit` package
  - Login endpoint: 5 attempts per 15 minutes per IP
  - Signup endpoint: 3 attempts per hour per IP
  - Token refresh: 10 attempts per 15 minutes per IP
  - General auth routes: 100 requests per 15 minutes per IP
  - Created `source/api/helpers/rate-limiter.js` with configurable limits

- **Role-Based Access Control (RBAC)**
  - New `authorize` middleware for role-based route protection
  - Supports ADMIN and USER roles
  - Easy to apply to any route: `authorize('ADMIN')` or `authorize('ADMIN', 'USER')`

- **Logout Endpoint**
  - Added `POST /auth/logout` endpoint
  - Properly invalidates both access and refresh tokens from Redis
  - Prevents token reuse after logout

#### Fixed
- **Redis Session Management**
  - Fixed TTL mismatch: signup was storing tokens with 10min TTL but JWT expired in 1hr
  - Login now stores tokens in Redis (previously didn't store them at all)
  - Access tokens stored with 3600s TTL (matching 1hr JWT expiration)
  - Refresh tokens stored with 604800s TTL (matching 7-day expiration)
  - Token keys now prefixed: `access:userId:logoutPin` and `refresh:userId:logoutPin`
  
- **Authentication Middleware Enhancement**
  - Now validates tokens against Redis on every request
  - Prevents use of logged-out tokens
  - Returns specific error messages for different failure scenarios

- **Missing Export Bug**
  - Fixed `generateRequestId` function not exported from `helper.js`
  - Function was being called in `main.js` but wasn't in exports
  - Also fixed undefined `isSuccess` variable bug in `sendResponse`

#### Changed
- **JWT Helper Improvements**
  - Added `createRefreshToken` function
  - Exported `JWT_ACCESS_TOKEN_EXPIRATION` and `JWT_REFRESH_TOKEN_EXPIRATION` constants
  - Added warning when JWT_SECRET not found in environment
  - All JWT configuration centralized and documented

- **Auth Service Refactoring**
  - Both signup and login now return access token AND refresh token
  - Consistent token storage pattern across signup/login
  - Improved error handling with specific error types
  - logout now removes both token types from Redis

- **Controller Consistency**
  - All auth controller methods now use consistent response format
  - Added `refreshToken` controller method
  - Improved error handling with fallback status codes

- **Router Organization**
  - Routes clearly separated into public and protected
  - Rate limiters applied to appropriate routes
  - General rate limiter applied to all auth routes
  - Comments added for clarity

### 📚 Documentation

#### Added
- `README.md` - Comprehensive project documentation
- `AUTHENTICATION_IMPROVEMENTS.md` - Detailed security implementation guide
- `ENV_SETUP.md` - Environment configuration instructions
- `CHANGELOG.md` - This file
- `.gitignore` - Git ignore rules

### 📦 Dependencies

#### Added
- `express-rate-limit@^7.x` - Rate limiting middleware

### 🏗️ Architecture

#### Modified Files
- `source/api/helpers/jwt-helper.js` - Environment variable support, refresh tokens
- `source/api/helpers/helper.js` - RBAC, authentication enhancement, generateRequestId
- `source/api/services/auth-service.js` - Refresh token system, Redis storage fixes
- `source/api/controllers/auth-controller.js` - Logout and refresh endpoints
- `source/application-router.js` - Rate limiting, logout and refresh routes
- `package.json` - Added express-rate-limit

#### Created Files
- `source/api/helpers/rate-limiter.js` - Rate limiting configuration
- `.gitignore` - Git ignore patterns
- `ENV_SETUP.md` - Environment setup guide
- `README.md` - Project documentation
- `AUTHENTICATION_IMPROVEMENTS.md` - Security implementation details
- `CHANGELOG.md` - Change history

---

## Previous Development

### Initial Implementation
- Basic authentication with JWT
- User signup and login
- PostgreSQL with Sequelize ORM
- MongoDB connection setup
- Redis integration
- User model with ADMIN/USER roles
- Question bank data model
- Class, Subject, and Chapter models
- Basic class CRUD operations
- Custom error handling classes
- Input validation with express-validator

---

## Upcoming Changes

### Planned for Next Release
- Complete question bank API (CRUD operations)
- Test generator functionality
- Test-taking interface
- Question search and filtering
- Pagination for questions

### Future Enhancements
- Password reset flow
- Email verification system
- 2FA/OTP support
- Advanced test analytics
- Bulk question import/export
- Question difficulty adjustment algorithms
- Student progress tracking

