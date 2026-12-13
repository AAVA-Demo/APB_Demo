(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      const mockTransactions = [
        { transactionId: 'txn-001', cardId: 'card-001', cardName: 'Platinum Rewards', amount: 1250, category: 'Food & Dining', merchant: 'Restaurant ABC', date: '2025-12-15T18:30:00Z', description: 'Dinner', status: 'posted' },
        { transactionId: 'txn-002', cardId: 'card-001', cardName: 'Platinum Rewards', amount: 3500, category: 'Shopping', merchant: 'Electronics Store', date: '2025-12-10T14:20:00Z', description: 'Laptop accessories', status: 'posted' },
        { transactionId: 'txn-003', cardId: 'card-002', cardName: 'Travel Elite', amount: 8500, category: 'Travel', merchant: 'Airlines XYZ', date: '2025-12-05T09:00:00Z', description: 'Flight tickets', status: 'posted' },
        { transactionId: 'txn-004', cardId: 'card-002', cardName: 'Travel Elite', amount: 2200, category: 'Fuel', merchant: 'Gas Station', date: '2025-12-12T07:45:00Z', description: 'Fuel', status: 'posted' },
        { transactionId: 'txn-005', cardId: 'card-003', cardName: 'Cashback Plus', amount: 1800, category: 'Entertainment', merchant: 'Cinema Hall', date: '2025-12-08T19:00:00Z', description: 'Movie tickets', status: 'posted' },
        { transactionId: 'txn-006', cardId: 'card-003', cardName: 'Cashback Plus', amount: 950, category: 'Utilities', merchant: 'Electric Company', date: '2025-12-01T10:00:00Z', description: 'Electricity bill', status: 'posted' },
        { transactionId: 'txn-007', cardId: 'card-001', cardName: 'Platinum Rewards', amount: 450, category: 'Healthcare', merchant: 'Pharmacy', date: '2025-11-28T16:30:00Z', description: 'Medicines', status: 'posted' },
        { transactionId: 'txn-008', cardId: 'card-002', cardName: 'Travel Elite', amount: 1300, category: 'Education', merchant: 'Online Course', date: '2025-11-25T12:00:00Z', description: 'Course fee', status: 'posted' },
        { transactionId: 'txn-009', cardId: 'card-001', cardName: 'Platinum Rewards', amount: 2300, category: 'Food & Dining', merchant: 'Grocery Store', date: '2025-11-20T11:00:00Z', description: 'Groceries', status: 'posted' },
        { transactionId: 'txn-010', cardId: 'card-003', cardName: 'Cashback Plus', amount: 750, category: 'Miscellaneous', merchant: 'Gift Shop', date: '2025-11-15T15:30:00Z', description: 'Gifts', status: 'posted' }
      ];
      this.getTransactions = function(userId, page, limit) {
        page = page || 1;
        limit = limit || 50;
        const start = (page - 1) * limit;
        const end = start + limit;
        return $q.resolve(angular.copy(mockTransactions.slice(start, end)));
      };
      this.getTransactionById = function(transactionId) {
        const txn = mockTransactions.find(t => t.transactionId === transactionId);
        return txn ? $q.resolve(angular.copy(txn)) : $q.reject('Transaction not found');
      };
    }]);
})();