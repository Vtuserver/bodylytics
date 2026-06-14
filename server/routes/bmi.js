const express = require('express');
const { body } = require('express-validator');
const ctrl = require('../controllers/bmiController');
const protect = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();
router.use(protect);

const bmiRules = [
  body('weight').isFloat({ min:1 }).withMessage('Valid weight required'),
  body('weightUnit').isIn(['kg','lbs']),
  body('height').isFloat({ min:1 }).withMessage('Valid height required'),
  body('heightUnit').isIn(['cm','ft']),
  body('age').optional().isInt({ min:2, max:120 }),
  body('notes').optional().isLength({ max:500 }),
];

// Order matters: specific before parameterized
router.delete('/history', ctrl.clearHistory);
router.get('/history',    ctrl.getHistory);
router.post('/calculate', bmiRules, validate, ctrl.calculate);
router.get('/stats',      ctrl.getStats);
router.get('/export',     ctrl.exportCSV);
router.get('/:id',        ctrl.getOne);
router.delete('/:id',     ctrl.deleteOne);

module.exports = router;
