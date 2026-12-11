(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('transactionService', ['$http', '$q', function($http, $q) {
      const self = this;
      const mockTransactions = [
        { transactionId: 'txn-001', cardId: 'card-001', amount: 45.50, currency: 'USD', category: 'Food & Dining', merchant: 'Starbucks', transactionDate: new Date('2024-01-15'), description: 'Coffee' },
        { transactionId: 'txn-002', cardId: 'card-001', amount: 120.00, currency: 'USD', category: 'Fuel', merchant: 'Shell', transactionDate: new Date('2024-01-14'), description: 'Gas' },
        { transactionId: 'txn-003', cardId: 'card-001', amount: 89.99, currency: 'USD', category: 'Shopping', merchant: 'Amazon', transactionDate: new Date('2024-01-13'), description: 'Books' },
        { transactionId: 'txn-004', cardId: 'card-002', amount: 250.00, currency: 'USD', category: 'Travel', merchant: 'Delta', transactionDate: new Date('2024-01-12'), description: 'Flight' },
        { transactionId: 'txn-005', cardId: 'card-002', amount: 65.00, currency: 'USD', category: 'Entertainment', merchant: 'Netflix', transactionDate: new Date('2024-01-11'), description: 'Subscription' },
        { transactionId: 'txn-006', cardId: 'card-003', amount: 1200.00, currency: 'USD', category: 'Shopping', merchant: 'Apple', transactionDate: new Date('2024-01-10'), description: 'iPhone' },
        { transactionId: 'txn-007', cardId: 'card-003', amount: 150.00, currency: 'USD', category: 'Food & Dining', merchant: 'Whole Foods', transactionDate: new Date('2024-01-09'), description: 'Groceries' },
        { transactionId: 'txn-008', cardId: 'card-001', amount: 75.00, currency: 'USD', category: 'Utilities', merchant: 'Electric Co', transactionDate: new Date('2023-12-28'), description: 'Bill' },
        { transactionId: 'txn-009', cardId: 'card-002', amount: 200.00, currency: 'USD', category: 'Healthcare', merchant: 'Dr. Smith', transactionDate: new Date('2023-12-20'), description: 'Checkup' },
        { transactionId: 'txn-010', cardId: 'card-003', amount: 500.00, currency: 'USD', category: 'Education', merchant: 'Coursera', transactionDate: new Date('2023-12-15'), description: 'Course' },
        { transactionId: 'txn-011', cardId: 'card-001', amount: 35.00, currency: 'USD', category: 'Miscellaneous', merchant: 'Post Office', transactionDate: new Date('2023-12-10'), description: 'Stamps' },
        { transactionId: 'txn-012', cardId: 'card-002', amount: 180.00, currency: 'USD', category: 'Food & Dining', merchant: 'Olive Garden', transactionDate: new Date('2023-11-25'), description: 'Dinner' }
      ];
      self.fetchTransactions = (userId, startDate, endDate) => {
        return $q((resolve) => {
          setTimeout(() => {
            const filtered = mockTransactions.filter(t => {
              const tDate = new Date(t.transactionDate);
              return (!startDate || tDate >= startDate) && (!endDate || tDate <= endDate);
            });
            resolve(filtered);
          }, 400);
        });
      };
    }]);
})();