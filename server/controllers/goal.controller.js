const Goal = require('../models/Goal');

// Get all goals for a user
exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch goals' });
  }
};

// Create a new goal
exports.createGoal = async (req, res) => {
  try {
    const { name, targetAmount, currentAmount, category, deadline } = req.body;
    if (!name || !targetAmount || !category) {
      return res.status(400).json({ error: 'Name, target amount, and category are required' });
    }
    const goal = new Goal({
      name,
      targetAmount,
      currentAmount: currentAmount || 0,
      category,
      deadline,
      user: req.user._id,
    });
    await goal.save();
    res.status(201).json(goal);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create goal' });
  }
};

// Update a goal
exports.updateGoal = async (req, res) => {
  try {
    const { name, targetAmount, currentAmount, category, deadline } = req.body;
    const goal = await Goal.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { name, targetAmount, currentAmount, category, deadline, updatedAt: Date.now() },
      { new: true }
    );
    if (!goal) return res.status(404).json({ error: 'Goal not found' });
    res.json(goal);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update goal' });
  }
};

// Delete a goal
exports.deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!goal) return res.status(404).json({ error: 'Goal not found' });
    res.json({ message: 'Goal deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete goal' });
  }
};
