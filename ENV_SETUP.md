# Environment Setup

## Required: Create .env file

Copy the following content into a new `.env` file in the root directory:

```env
# Server Configuration
NODE_ENV=development
PORT=8000

# JWT Configuration
# IMPORTANT: Generate a secure random string for JWT_SECRET in production
# You can use: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your_secure_random_jwt_secret_key_change_this_in_production_min_32_chars
JWT_ACCESS_TOKEN_EXPIRATION=1h
JWT_REFRESH_TOKEN_EXPIRATION=7d

# Database - PostgreSQL
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=rajatkumar
POSTGRES_PASSWORD=password
POSTGRES_DB=learn_my_way
POSTGRES_ERASE_DATA=true

# Database - MongoDB
MONGODB_URI=mongodb://localhost:27017/learn_my_way

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=password
```

## Security Note

⚠️ **IMPORTANT**: 
- Never commit the `.env` file to version control
- Generate a strong JWT_SECRET for production using: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
- Change all default passwords before deploying to production

