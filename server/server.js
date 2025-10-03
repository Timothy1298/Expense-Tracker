const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const transactionsRoutes = require('./routes/transactions.routes');

const budgetRoutes = require('./routes/budget.routes');

const categoryRoutes = require('./routes/category.routes');

const goalRoutes = require('./routes/goal.routes');
const reportRoutes = require('./routes/report.routes');

const settingsRoutes = require('./routes/settings.routes');

const profileRoutes = require('./routes/profile.routes');
const dashboardRoutes = require('./routes/dashboard.routes');

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    const app = express();
    app.use(cors());
    app.use(express.json());
  app.use('/api/auth', authRoutes);
  app.use('/api/transactions', transactionsRoutes);
  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/budgets', budgetRoutes);
  app.use('/api/categories', categoryRoutes);
  app.use('/api/goals', goalRoutes);
  app.use('/api/reports', reportRoutes);
  app.use('/api/settings', settingsRoutes);
  app.use('/api/profile', profileRoutes);
    app.listen(process.env.PORT || 5000, () =>
      console.log('Server running on port', process.env.PORT || 5000)
    );
  })
  .catch((err) => console.error('MongoDB connection error:', err));
