const express = require('express');
const { body } = require('express-validator');
const rateLimit = require('express-rate-limit');
const ctrl = require('../controllers/authController');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();
const limiter = rateLimit({ windowMs: 15*60*1000, max: 10, message: { success: false, message: 'Too many attempts.' } });

const registerRules = [
  body('name').trim().isLength({ min:2, max:60 }).withMessage('Name must be 2-60 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min:8 }).withMessage('Password must be 8+ characters').matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Must contain upper, lower case and a number'),
  body('age').optional().isInt({ min:2, max:120 }),
  body('gender').optional().isIn(['Male','Female','Other','Prefer not to say']),
];
const loginRules = [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty().withMessage('Password required'),
];

router.post('/register', limiter, registerRules, validate, ctrl.register);
router.post('/login',    limiter, loginRules, validate, ctrl.login);
router.get('/me',        protect, ctrl.getMe);
router.put('/profile',   protect, ctrl.updateProfile);
router.post('/forgot-password',       limiter, ctrl.forgotPassword);
router.post('/reset-password/:token',         ctrl.resetPassword);

module.exports = router;
