(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
      var mockTransactions = [
        {transactionId: 'T001', cardId: 'C001', amount: 150, date: new Date('2024-01-15'), category: 'Food & Dining', merchant: 'Restaurant A', description: 'Dinner', transactionType: 'debit'},
        {transactionId: 'T002', cardId: 'C001', amount: 80, date: new Date('2024-01-18'), category: 'Fuel', merchant: 'Gas Station B', description: 'Fuel', transactionType: 'debit'},
        {transactionId: 'T003', cardId: 'C002', amount: 500, date: new Date('2024-01-20'), category: 'Shopping', merchant: 'Electronics Store C', description: 'Laptop', transactionType: 'debit'},
        {transactionId: 'T004', cardId: 'C002', amount: 200, date: new Date('2024-01-22'), category: 'Travel', merchant: 'Airline D', description: 'Flight', transactionType: 'debit'},
        {transactionId: 'T005', cardId: 'C003', amount: 50, date: new Date('2024-01-25'), category: 'Entertainment', merchant: 'Cinema E', description: 'Movie', transactionType: 'debit'},
        {transactionId: 'T006', cardId: 'C001', amount: 120, date: new Date('2024-01-28'), category: 'Utilities', merchant: 'Electric Company F', description: 'Bill', transactionType: 'debit'},
        {transactionId: 'T007', cardId: 'C002', amount: 300, date: new Date('2024-01-30'), category: 'Healthcare', merchant: 'Hospital G', description: 'Checkup', transactionType: 'debit'},
        {transactionId: 'T008', cardId: 'C003', amount: 250, date: new Date('2024-02-02'), category: 'Education', merchant: 'Online Platform H', description: 'Course', transactionType: 'debit'},
        {transactionId: 'T009', cardId: 'C001', amount: 75, date: new Date('2024-02-05'), category: 'Miscellaneous', merchant: 'Gift Shop I', description: 'Gift', transactionType: 'debit'},
        {transactionId: 'T010', cardId: 'C002', amount: 180, date: new Date('2024-02-08'), category: 'Food & Dining', merchant: 'Cafe J', description: 'Lunch', transactionType: 'debit'}
      ];
      return {
        fetchTransactions: function(page, limit) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockTransactions));
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();