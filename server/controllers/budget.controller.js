const Budget = require('../models/Budget');

// Get all budgets for a user (with optional filters)
exports.getBudgets = async (req, res) => {
  try {
    const query = { user: req.user._id };
    if (req.query.name) query.name = { $regex: req.query.name, $options: 'i' };
    if (req.query.category) query.category = req.query.category;
    // Status is calculated on frontend, not stored
    const budgets = await Budget.find(query).sort({ createdAt: -1 });
    res.json(budgets);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch budgets' });
  }
};

// Create a new budget
exports.createBudget = async (req, res) => {
  try {
    const { name, amount, category } = req.body;
    if (!name || !amount || !category) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const budget = new Budget({
      name,
      amount,
      category,
      user: req.user._id,
    });
    await budget.save();
    res.status(201).json(budget);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create budget' });
  }
};

// Update a budget
exports.updateBudget = async (req, res) => {
  try {
    const { name, amount, category } = req.body;
    const budget = await Budget.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { name, amount, category, updatedAt: Date.now() },
      { new: true }
    );
    if (!budget) return res.status(404).json({ error: 'Budget not found' });
    res.json(budget);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update budget' });
  }
};

// Delete a budget
exports.deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!budget) return res.status(404).json({ error: 'Budget not found' });
    res.json({ message: 'Budget deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete budget' });
  }
};
