(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', function($http, $q) {
    var apiBase = '/api';
    this.getTransactions = function(userId, dateRange) {
      var deferred = $q.defer();
      var mockTransactions = [
        {transactionId: 'txn-001', cardId: 'card-001', amount: 1200, category: 'Food & Dining', transactionDate: '2024-12-01T10:30:00Z', merchantName: 'Restaurant ABC', description: 'Dinner'},
        {transactionId: 'txn-002', cardId: 'card-001', amount: 800, category: 'Fuel', transactionDate: '2024-12-02T08:15:00Z', merchantName: 'Gas Station XYZ', description: 'Fuel'},
        {transactionId: 'txn-003', cardId: 'card-002', amount: 3500, category: 'Shopping', transactionDate: '2024-12-03T14:20:00Z', merchantName: 'Mall Store', description: 'Clothing'},
        {transactionId: 'txn-004', cardId: 'card-001', amount: 2500, category: 'Travel', transactionDate: '2024-12-05T09:00:00Z', merchantName: 'Airline', description: 'Flight booking'},
        {transactionId: 'txn-005', cardId: 'card-003', amount: 1500, category: 'Entertainment', transactionDate: '2024-12-07T19:30:00Z', merchantName: 'Cinema', description: 'Movie tickets'},
        {transactionId: 'txn-006', cardId: 'card-002', amount: 900, category: 'Utilities', transactionDate: '2024-12-08T11:00:00Z', merchantName: 'Electric Company', description: 'Electricity bill'},
        {transactionId: 'txn-007', cardId: 'card-003', amount: 2200, category: 'Healthcare', transactionDate: '2024-12-10T15:45:00Z', merchantName: 'Hospital', description: 'Medical checkup'},
        {transactionId: 'txn-008', cardId: 'card-001', amount: 1800, category: 'Education', transactionDate: '2024-12-12T10:00:00Z', merchantName: 'Online Course', description: 'Course fee'},
        {transactionId: 'txn-009', cardId: 'card-002', amount: 600, category: 'Miscellaneous', transactionDate: '2024-12-13T16:20:00Z', merchantName: 'General Store', description: 'Misc items'},
        {transactionId: 'txn-010', cardId: 'card-001', amount: 1100, category: 'Food & Dining', transactionDate: '2024-11-15T12:30:00Z', merchantName: 'Cafe', description: 'Lunch'},
        {transactionId: 'txn-011', cardId: 'card-002', amount: 700, category: 'Fuel', transactionDate: '2024-11-18T07:45:00Z', merchantName: 'Gas Station', description: 'Fuel'},
        {transactionId: 'txn-012', cardId: 'card-003', amount: 4000, category: 'Shopping', transactionDate: '2024-11-20T13:00:00Z', merchantName: 'Electronics Store', description: 'Gadgets'},
        {transactionId: 'txn-013', cardId: 'card-001', amount: 3200, category: 'Travel', transactionDate: '2024-10-10T08:00:00Z', merchantName: 'Hotel', description: 'Hotel booking'},
        {transactionId: 'txn-014', cardId: 'card-002', amount: 1300, category: 'Entertainment', transactionDate: '2024-10-15T20:00:00Z', merchantName: 'Concert', description: 'Concert tickets'},
        {transactionId: 'txn-015', cardId: 'card-003', amount: 950, category: 'Utilities', transactionDate: '2024-10-20T10:30:00Z', merchantName: 'Water Company', description: 'Water bill'}
      ];
      deferred.resolve(mockTransactions);
      return deferred.promise;
    };
  }]);
})();