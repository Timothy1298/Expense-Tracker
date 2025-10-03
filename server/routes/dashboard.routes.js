const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// Helper: get totals and summaries
async function getDashboardData() {
  const income = await Transaction.aggregate([
    { $match: { type: 'Income' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);
  const expenses = await Transaction.aggregate([
    { $match: { type: 'Expense' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);
  const remainingBudget = (income[0]?.total || 0) - (expenses[0]?.total || 0);
  const transactions = await Transaction.find().sort({ date: -1 }).limit(10);
  // Add more summaries as needed
  return {
    income: income[0]?.total || 0,
    expenses: expenses[0]?.total || 0,
    remainingBudget,
    // Always return Chart.js-compatible objects
    monthlyTrends: { labels: [], datasets: [] },
    categoryDistribution: { labels: [], datasets: [] },
    incomeVsExpense: { labels: [], datasets: [] },
    transactions,
    goals: [],
    budgetOverview: [],
    user: 'User',
    systemStatus: 'Online',
    lastSync: new Date().toISOString(),
    theme: 'dark',
  };
}

router.get('/', async (req, res) => {
  try {
    const data = await getDashboardData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
});

module.exports = router;
