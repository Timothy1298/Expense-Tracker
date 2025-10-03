const express = require('express');
const router = express.Router();
const budgetController = require('../controllers/budget.controller');
const protect = require('../middleware/auth.middleware');

// All routes require authentication
router.get('/', protect, budgetController.getBudgets);
router.post('/', protect, budgetController.createBudget);
router.put('/:id', protect, budgetController.updateBudget);
router.delete('/:id', protect, budgetController.deleteBudget);

module.exports = router;
