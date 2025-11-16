const { body, validationResult } = require('express-validator');
class AuthValidator {
    signupValidation() {
        return [
            body('name').isString().notEmpty().withMessage('Name is required'),
            body('email').optional().isEmail().withMessage('Email must be a valid email address'),
            body('phone').optional().isString().withMessage('Phone must be a valid phone number'),
            body('password')
            .isLength({ min: 6 })
            .withMessage('Password must be at least 6 characters long')
            .matches(/[A-Za-z]/)
            .withMessage('Password must contain at least one letter')
            .matches(/[0-9]/)
            .withMessage('Password must contain at least one number')
            .matches(/[!@#$%^&*(),.?":{}|<>]/)
            .withMessage('Password must contain at least one special character'),
            body('user_type').isString().notEmpty().withMessage('User type is required'),

            body().custom((value) => {
                if (!value.email && !value.phone) {
                    throw new Error('Either email or phone is required');
                }
                return true; // Indicates the validation passed
            }),
        ];
    }

    loginValidation() {
        return [
            body('username').isString().notEmpty().withMessage('Username is required'),
            body('password')
                .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
                .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
                .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
                .matches(/[0-9]/).withMessage('Password must contain at least one number')
                .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('Password must contain at least one special character'),
        ];
    }

}

module.exports = new AuthValidator();