
require('dotenv').config({ path: __dirname + '/.env' });
const mongoose = require('mongoose');

const User = require('./models/User');
const Category = require('./models/Category');
const Transaction = require('./models/Transaction');
const Budget = require('./models/Budget');
const Goal = require('./models/Goal');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  // Get a user to assign as owner (first user in DB)
  const user = await User.findOne();
  if (!user) throw new Error('No user found. Please register a user first.');

  // Seed Categories
  const categories = [];
  for (let i = 1; i <= 10; i++) {
    categories.push({ name: `Category${i}`, color: `#${Math.floor(Math.random()*16777215).toString(16)}`, user: user._id });
  }
  await Category.deleteMany({ user: user._id });
  const createdCategories = await Category.insertMany(categories);

  // Seed Budgets
  const budgets = createdCategories.map((cat, i) => ({
    name: `Budget${i+1}`,
    amount: Math.floor(Math.random()*10000+1000),
    category: cat.name,
    user: user._id,
  }));
  await Budget.deleteMany({ user: user._id });
  await Budget.insertMany(budgets);

  // Seed Goals
  const goals = createdCategories.map((cat, i) => ({
    name: `Goal${i+1}`,
    targetAmount: Math.floor(Math.random()*20000+5000),
    currentAmount: Math.floor(Math.random()*5000),
    category: cat.name,
    user: user._id,
    deadline: new Date(Date.now() + (i+1)*30*24*60*60*1000),
  }));
  await Goal.deleteMany({ user: user._id });
  await Goal.insertMany(goals);

  // Seed Transactions
  const transactions = [];
  for (let i = 0; i < 10; i++) {
    transactions.push({
      amount: Math.floor(Math.random()*5000+100),
      category: createdCategories[i % createdCategories.length].name,
      date: new Date(Date.now() - i*24*60*60*1000),
      description: `Transaction ${i+1}`,
      type: i % 2 === 0 ? 'Expense' : 'Income',
      user: user._id,
    });
  }
  await Transaction.deleteMany({ user: user._id });
  await Transaction.insertMany(transactions);

  console.log('Seeded 10 entries for categories, budgets, goals, transactions.');
  process.exit();
}

seed().catch(e => { console.error(e); process.exit(1); });
