const { body } = require('express-validator');

const validateRegistration = [
  body('name')
    .trim()
    .notEmpty().withMessage('Full name is required')
    .isLength({ min: 2, max: 255 }).withMessage('Name must be 2-255 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),
  
  body('phone')
    .trim()
    .notEmpty().withMessage('Phone number is required')
    .matches(/^[0-9]{10}$/).withMessage('Phone number must be exactly 10 digits'),
  
  body('course')
    .trim()
    .notEmpty().withMessage('Course/Year is required')
    .isLength({ min: 2, max: 255 }).withMessage('Course must be 2-255 characters'),
  
  body('topic')
    .optional()
    .trim()
    .isLength({ max: 255 }).withMessage('Topic must be under 255 characters'),
  
  body('team_member')
    .optional()
    .trim()
    .isLength({ max: 255 }).withMessage('Team member name must be under 255 characters')
];

const validateContact = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 255 }).withMessage('Name must be 2-255 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),
  
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 2000 }).withMessage('Message must be 10-2000 characters')
];

module.exports = { validateRegistration, validateContact };
