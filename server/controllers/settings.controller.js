const Settings = require('../models/Settings');

// Get settings for a user
exports.getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne({ user: req.user._id });
    if (!settings) {
      settings = new Settings({ user: req.user._id });
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
};

// Update settings for a user
exports.updateSettings = async (req, res) => {
  try {
    const update = req.body;
    const settings = await Settings.findOneAndUpdate(
      { user: req.user._id },
      { ...update, updatedAt: Date.now() },
      { new: true, upsert: true }
    );
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
};
