(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    const self = this;
    const mockTransactions = [
      {transactionId: 'T001', cardId: 'CC001', date: new Date('2026-12-01'), merchant: 'Amazon', amount: 2500, category: 'Shopping', description: 'Online shopping', status: 'posted'},
      {transactionId: 'T002', cardId: 'CC001', date: new Date('2026-12-03'), merchant: 'Shell Gas', amount: 1200, category: 'Fuel', description: 'Fuel refill', status: 'posted'},
      {transactionId: 'T003', cardId: 'CC002', date: new Date('2026-12-05'), merchant: 'Starbucks', amount: 450, category: 'Food & Dining', description: 'Coffee', status: 'posted'},
      {transactionId: 'T004', cardId: 'CC001', date: new Date('2026-12-07'), merchant: 'Netflix', amount: 799, category: 'Entertainment', description: 'Subscription', status: 'posted'},
      {transactionId: 'T005', cardId: 'CC003', date: new Date('2026-12-08'), merchant: 'Uber', amount: 850, category: 'Travel', description: 'Ride', status: 'posted'},
      {transactionId: 'T006', cardId: 'CC002', date: new Date('2026-12-10'), merchant: 'Walmart', amount: 3200, category: 'Shopping', description: 'Groceries', status: 'posted'},
      {transactionId: 'T007', cardId: 'CC003', date: new Date('2026-11-15'), merchant: 'Electric Co', amount: 2100, category: 'Utilities', description: 'Electricity bill', status: 'posted'},
      {transactionId: 'T008', cardId: 'CC001', date: new Date('2026-11-20'), merchant: 'Apollo Hospital', amount: 5000, category: 'Healthcare', description: 'Checkup', status: 'posted'},
      {transactionId: 'T009', cardId: 'CC002', date: new Date('2026-11-25'), merchant: 'Coursera', amount: 3500, category: 'Education', description: 'Online course', status: 'posted'},
      {transactionId: 'T010', cardId: 'CC003', date: new Date('2026-11-28'), merchant: 'Misc Store', amount: 1500, category: 'Miscellaneous', description: 'Various items', status: 'posted'},
      {transactionId: 'T011', cardId: 'CC001', date: new Date('2026-10-05'), merchant: 'Restaurant', amount: 2800, category: 'Food & Dining', description: 'Dinner', status: 'posted'},
      {transactionId: 'T012', cardId: 'CC002', date: new Date('2026-10-12'), merchant: 'HP Gas', amount: 1100, category: 'Fuel', description: 'Fuel', status: 'posted'},
      {transactionId: 'T013', cardId: 'CC003', date: new Date('2026-10-18'), merchant: 'Flipkart', amount: 4500, category: 'Shopping', description: 'Electronics', status: 'posted'},
      {transactionId: 'T014', cardId: 'CC001', date: new Date('2026-09-10'), merchant: 'Air India', amount: 15000, category: 'Travel', description: 'Flight tickets', status: 'posted'},
      {transactionId: 'T015', cardId: 'CC002', date: new Date('2026-09-22'), merchant: 'PVR Cinemas', amount: 1200, category: 'Entertainment', description: 'Movie tickets', status: 'posted'}
    ];
    self.getAllTransactions = function() {
      return $q.resolve(mockTransactions);
    };
    self.getTransactions = function(cardId) {
      const filtered = cardId ? mockTransactions.filter(t => t.cardId === cardId) : mockTransactions;
      return $q.resolve(filtered);
    };
  }]);
})();