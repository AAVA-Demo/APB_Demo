const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const mockCards = [
  { cardId: 'C001', userId: 'U001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardName: 'Visa Platinum', creditLimit: 10000, availableCredit: 7500, outstandingBalance: 2500, billingCycle: '1st-30th', expiryDate: '12/2026', status: 'Active' },
  { cardId: 'C002', userId: 'U001', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardName: 'MasterCard Gold', creditLimit: 15000, availableCredit: 12000, outstandingBalance: 3000, billingCycle: '1st-30th', expiryDate: '06/2025', status: 'Active' },
  { cardId: 'C003', userId: 'U001', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardName: 'Amex Blue', creditLimit: 20000, availableCredit: 18000, outstandingBalance: 2000, billingCycle: '1st-30th', expiryDate: '03/2027', status: 'Active' }
];
const mockTransactions = [
  { transactionId: 'T001', cardId: 'C001', amount: 150, category: 'Food & Dining', merchant: 'Pizza Restaurant', date: '2024-01-15', description: 'Dinner' },
  { transactionId: 'T002', cardId: 'C001', amount: 60, category: 'Fuel', merchant: 'Shell Gas Station', date: '2024-01-16', description: 'Gas' },
  { transactionId: 'T003', cardId: 'C002', amount: 200, category: 'Shopping', merchant: 'Amazon', date: '2024-01-17', description: 'Electronics' },
  { transactionId: 'T004', cardId: 'C002', amount: 500, category: 'Travel', merchant: 'Delta Airlines', date: '2024-01-18', description: 'Flight' },
  { transactionId: 'T005', cardId: 'C003', amount: 80, category: 'Entertainment', merchant: 'Netflix', date: '2024-01-19', description: 'Subscription' },
  { transactionId: 'T006', cardId: 'C001', amount: 120, category: 'Utilities', merchant: 'Electric Company', date: '2024-01-20', description: 'Bill' },
  { transactionId: 'T007', cardId: 'C002', amount: 300, category: 'Healthcare', merchant: 'City Hospital', date: '2024-01-21', description: 'Checkup' },
  { transactionId: 'T008', cardId: 'C003', amount: 250, category: 'Education', merchant: 'Online Course', date: '2024-01-22', description: 'Course Fee' }
];
app.get('/api/cards', (req, res) => {
  res.json(mockCards);
});
app.get('/api/cards/:cardId', (req, res) => {
  const card = mockCards.find(c => c.cardId === req.params.cardId);
  if (card) {
    res.json(card);
  } else {
    res.status(404).json({ error: 'Card not found' });
  }
});
app.get('/api/cards/:cardId/analysis', (req, res) => {
  const cardTxns = mockTransactions.filter(t => t.cardId === req.params.cardId);
  const monthlySpend = cardTxns.reduce((sum, t) => sum + t.amount, 0);
  const categoryBreakdown = {};
  cardTxns.forEach(t => {
    categoryBreakdown[t.category] = (categoryBreakdown[t.category] || 0) + t.amount;
  });
  res.json({
    cardId: req.params.cardId,
    monthlySpend: monthlySpend,
    categoryBreakdown: categoryBreakdown,
    transactionCount: cardTxns.length
  });
});
app.get('/api/transactions', (req, res) => {
  res.json(mockTransactions);
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});
