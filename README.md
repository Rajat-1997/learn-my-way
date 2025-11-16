# Learn My Way - Educational Platform

A Node.js-based educational platform with authentication, question bank, and test generation capabilities.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- PostgreSQL
- MongoDB
- Redis

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Set up environment variables:**
   - Create a `.env` file in the root directory
   - Follow instructions in `ENV_SETUP.md`

3. **Configure databases:**
   - PostgreSQL: Update `conf/config.json` or use environment variables
   - MongoDB: Update connection string in `.env`
   - Redis: Update connection details in `.env`

4. **Run the application:**
```bash
npm run dev
```

Server will start on `http://localhost:8000` (or PORT specified in .env)

---

## 📚 Documentation

- **[ENV_SETUP.md](./ENV_SETUP.md)** - Environment configuration guide
- **[AUTHENTICATION_IMPROVEMENTS.md](./AUTHENTICATION_IMPROVEMENTS.md)** - Complete authentication system documentation

---

## 🔐 Authentication API

### Public Endpoints

#### Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass@123",
  "user_type": "USER"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "username": "John Doe",
  "password": "SecurePass@123",
  "user_type": "USER"
}
```

#### Refresh Token
```http
POST /auth/refresh
Content-Type: application/json

{
  "refreshToken": "your_refresh_token_here"
}
```

### Protected Endpoints

#### Logout
```http
POST /auth/logout
Authorization: Bearer your_access_token_here
```

---

## 🏗️ Architecture

### Tech Stack
- **Backend:** Node.js, Express.js
- **Databases:** PostgreSQL (primary), MongoDB (optional)
- **Cache:** Redis (session management)
- **Authentication:** JWT with refresh tokens
- **ORM:** Sequelize (PostgreSQL)

### Project Structure
```
learn-my-way/
├── conf/
│   └── config.json          # Environment-specific configs
├── source/
│   ├── api/
│   │   ├── controllers/     # Request handlers
│   │   ├── services/        # Business logic
│   │   ├── dal/            # Data access layer
│   │   ├── models/         # Database models
│   │   ├── validations/    # Input validators
│   │   ├── helpers/        # Utility functions
│   │   └── exceptions/     # Custom error classes
│   ├── main.js             # Application entry point
│   ├── init-db.js          # Database initialization
│   ├── application-router.js # Auth routes
│   └── generic-router.js   # API routes
├── .env                    # Environment variables (create this)
├── .gitignore             # Git ignore rules
└── package.json           # Dependencies

```

---

## 🔒 Security Features

- ✅ JWT-based authentication with access & refresh tokens
- ✅ Password hashing with bcrypt
- ✅ Redis session management
- ✅ Rate limiting (prevents brute force)
- ✅ Role-based access control (RBAC)
- ✅ Token revocation on logout
- ✅ Environment-based configuration

---

## 👥 User Roles

- **ADMIN** - Full access to system management
- **USER** - Standard user access

Use the `authorize` middleware to restrict routes by role:
```javascript
const { authenticate, authorize } = require('./api/helpers/helper');

router.post('/admin-route', 
  authenticate, 
  authorize('ADMIN'), 
  handler
);
```

---

## 📊 Database Models

### User
- id, username, email, phone, password, user_type
- Supports ADMIN and USER roles

### Question
- id, content (JSONB), type, answer, solution
- difficulty_level, topics, chapter_id, subject_id
- Flexible JSONB fields for various question types

### Class
- id, name, board (e.g., CBSE, ICSE)

### Subject
- id, subject_name, description

### Chapter
- id, chapter_name, description, subject_id, class_id

### ClassSubject (Junction Table)
- Maps classes to subjects (many-to-many)

---

## 🛠️ Development

### Available Scripts
```bash
npm run dev    # Start development server with nodemon
npm test       # Run tests (not implemented yet)
```

### Adding New Routes

**For public routes:**
Edit `source/application-router.js`

**For authenticated routes:**
Edit `source/generic-router.js` and use `authenticate` middleware

**For role-restricted routes:**
Use both `authenticate` and `authorize` middleware

---

## 📈 Current Progress

### ✅ Completed (Phase 1)
- [x] User authentication (signup, login, logout)
- [x] JWT with refresh tokens
- [x] Redis session management
- [x] Rate limiting
- [x] Role-based access control
- [x] Database models (User, Question, Class, Subject, Chapter)
- [x] Basic CRUD for classes

### 🚧 In Progress (Phase 1)
- [ ] Question bank API endpoints
- [ ] Test generator functionality
- [ ] Test-taking interface
- [ ] Question search & filtering

### 📅 Planned (Phase 2)
- [ ] Password reset flow
- [ ] Email verification
- [ ] 2FA/OTP support
- [ ] Advanced test analytics
- [ ] Bulk question import/export

---

## ⚙️ Configuration

### Environment Variables
See `ENV_SETUP.md` for complete list.

Key variables:
- `JWT_SECRET` - Secret key for JWT signing (required)
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 8000)
- Database connection strings
- Redis connection details

### Rate Limits (Configurable in rate-limiter.js)
- Login: 5 attempts / 15 minutes
- Signup: 3 attempts / hour
- Token Refresh: 10 attempts / 15 minutes
- General Auth: 100 requests / 15 minutes

---

## 🐛 Troubleshooting

### Common Issues

**Issue:** "JWT_SECRET not set" warning
- **Solution:** Create `.env` file with JWT_SECRET (see ENV_SETUP.md)

**Issue:** Cannot connect to database
- **Solution:** Check database is running and credentials in `.env` or `config.json`

**Issue:** "Token has been revoked"
- **Solution:** Token was logged out. Login again to get new tokens.

**Issue:** Rate limit errors
- **Solution:** Wait for the rate limit window to expire, or adjust limits in `rate-limiter.js`

---

## 📝 License

ISC

## 👤 Author

Rajat Kumar

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

---

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Note:** This is an educational platform under active development. See AUTHENTICATION_IMPROVEMENTS.md for detailed security implementation details.

