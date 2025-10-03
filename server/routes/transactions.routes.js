const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// Get all transactions
router.get('/', async (req, res) => {
	try {
		const transactions = await Transaction.find().sort({ date: -1 });
		res.json(transactions);
	} catch (err) {
		res.status(500).json({ message: 'Failed to fetch transactions' });
	}
});

// Create a transaction
router.post('/', async (req, res) => {
	try {
		const { amount, category, date, description, type } = req.body;
		const transaction = new Transaction({ amount, category, date, description, type });
		await transaction.save();
		res.status(201).json(transaction);
	} catch (err) {
		res.status(400).json({ message: 'Failed to create transaction' });
	}
});

// Update a transaction
router.put('/:id', async (req, res) => {
	try {
		const { amount, category, date, description, type } = req.body;
		const transaction = await Transaction.findByIdAndUpdate(
			req.params.id,
			{ amount, category, date, description, type },
			{ new: true }
		);
		if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
		res.json(transaction);
	} catch (err) {
		res.status(400).json({ message: 'Failed to update transaction' });
	}
});

// Delete a transaction
router.delete('/:id', async (req, res) => {
	try {
		const transaction = await Transaction.findByIdAndDelete(req.params.id);
		if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
		res.json({ message: 'Transaction deleted' });
	} catch (err) {
		res.status(400).json({ message: 'Failed to delete transaction' });
	}
});

module.exports = router;
