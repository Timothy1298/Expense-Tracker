const Transaction = require('../models/Transaction');
const Category = require('../models/Category');
const Goal = require('../models/Goal');

// Aggregate and return report data for the user
exports.getReports = async (req, res) => {
  try {
    const userId = req.user._id;
    // Spending Trends (last 6 months)
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }).reverse();
    const spendingTrends = await Promise.all(
      months.map(async (month) => {
        const [year, m] = month.split('-');
        const start = new Date(year, m - 1, 1);
        const end = new Date(year, m, 1);
        const total = await Transaction.aggregate([
          { $match: { user: userId, type: 'Expense', date: { $gte: start, $lt: end } } },
          { $group: { _id: null, total: { $sum: '$amount' } } },
        ]);
        return { month, total: total[0]?.total || 0 };
      })
    );
    // Income vs Expense (last month)
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const income = await Transaction.aggregate([
      { $match: { user: userId, type: 'Income', date: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const expense = await Transaction.aggregate([
      { $match: { user: userId, type: 'Expense', date: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    // Category Breakdown (last month)
    const categoryBreakdown = await Transaction.aggregate([
      { $match: { user: userId, date: { $gte: startOfMonth } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } },
    ]);
    // Net Worth (total income - total expense)
    const totalIncome = await Transaction.aggregate([
      { $match: { user: userId, type: 'Income' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const totalExpense = await Transaction.aggregate([
      { $match: { user: userId, type: 'Expense' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    const netWorth = (totalIncome[0]?.total || 0) - (totalExpense[0]?.total || 0);
    res.json({
      spendingTrends,
      incomeVsExpense: [
        { label: 'Income', value: income[0]?.total || 0 },
        { label: 'Expense', value: expense[0]?.total || 0 },
      ],
      categoryBreakdown,
      netWorth,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate report' });
  }
};

// Placeholder for custom report generation, PDF/image export, etc.
exports.generateCustomReport = async (req, res) => {
  res.json({ message: 'Custom report generated (placeholder)' });
};
exports.exportPDF = async (req, res) => {
  res.json({ message: 'PDF exported (placeholder)' });
};
exports.exportImage = async (req, res) => {
  res.json({ message: 'Image exported (placeholder)' });
};
