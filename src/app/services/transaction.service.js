(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.fetchTransactions = function(userId, dateRange) {
      var url = '/api/transactions?userId=' + userId;
      if (dateRange && dateRange.from && dateRange.to) {
        url += '&from=' + dateRange.from + '&to=' + dateRange.to;
      }
      return $http.get(url).then(function(response) {
        return response.data;
      }).catch(function() {
        return [
          {transactionId: 'txn-001', cardId: 'card-001', cardLast4: '1111', userId: userId, amount: 150, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: '2024-01-15', description: 'Dinner'},
          {transactionId: 'txn-002', cardId: 'card-001', cardLast4: '1111', userId: userId, amount: 80, category: 'Fuel', merchant: 'Gas Station XYZ', transactionDate: '2024-01-18', description: 'Fuel'},
          {transactionId: 'txn-003', cardId: 'card-002', cardLast4: '0004', userId: userId, amount: 500, category: 'Shopping', merchant: 'Mall Store', transactionDate: '2024-01-20', description: 'Clothing'},
          {transactionId: 'txn-004', cardId: 'card-002', cardLast4: '0004', userId: userId, amount: 1200, category: 'Travel', merchant: 'Airline', transactionDate: '2024-01-25', description: 'Flight tickets'},
          {transactionId: 'txn-005', cardId: 'card-003', cardLast4: '0009', userId: userId, amount: 200, category: 'Entertainment', merchant: 'Cinema', transactionDate: '2024-02-01', description: 'Movie tickets'},
          {transactionId: 'txn-006', cardId: 'card-003', cardLast4: '0009', userId: userId, amount: 100, category: 'Utilities', merchant: 'Electric Company', transactionDate: '2024-02-05', description: 'Electricity bill'},
          {transactionId: 'txn-007', cardId: 'card-001', cardLast4: '1111', userId: userId, amount: 300, category: 'Healthcare', merchant: 'Pharmacy', transactionDate: '2024-02-10', description: 'Medicines'},
          {transactionId: 'txn-008', cardId: 'card-002', cardLast4: '0004', userId: userId, amount: 600, category: 'Education', merchant: 'Online Course', transactionDate: '2024-02-15', description: 'Course fee'},
          {transactionId: 'txn-009', cardId: 'card-003', cardLast4: '0009', userId: userId, amount: 50, category: 'Miscellaneous', merchant: 'General Store', transactionDate: '2024-02-20', description: 'Misc items'},
          {transactionId: 'txn-010', cardId: 'card-001', cardLast4: '1111', userId: userId, amount: 120, category: 'Food & Dining', merchant: 'Cafe', transactionDate: '2024-03-01', description: 'Breakfast'},
          {transactionId: 'txn-011', cardId: 'card-002', cardLast4: '0004', userId: userId, amount: 90, category: 'Fuel', merchant: 'Gas Station', transactionDate: '2024-03-05', description: 'Fuel'},
          {transactionId: 'txn-012', cardId: 'card-003', cardLast4: '0009', userId: userId, amount: 400, category: 'Shopping', merchant: 'Electronics Store', transactionDate: '2024-03-10', description: 'Gadgets'}
        ];
      });
    };
  }]);
})();