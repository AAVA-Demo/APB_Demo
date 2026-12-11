(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFactory', ['$http', '$log', '$q', function($http, $log, $q) {
    var mockTransactions = [
      { transactionId: 't1', cardId: 'c1', category: 'Food & Dining', amount: 1200, date: '2024-01-15', merchant: 'Restaurant A' },
      { transactionId: 't2', cardId: 'c1', category: 'Fuel', amount: 800, date: '2024-01-18', merchant: 'Gas Station B' },
      { transactionId: 't3', cardId: 'c1', category: 'Shopping', amount: 3500, date: '2024-01-20', merchant: 'Mall C' },
      { transactionId: 't4', cardId: 'c2', category: 'Travel', amount: 2000, date: '2024-01-22', merchant: 'Airline D' },
      { transactionId: 't5', cardId: 'c2', category: 'Entertainment', amount: 600, date: '2024-01-25', merchant: 'Cinema E' },
      { transactionId: 't6', cardId: 'c3', category: 'Utilities', amount: 1500, date: '2024-01-28', merchant: 'Electric Co' },
      { transactionId: 't7', cardId: 'c3', category: 'Healthcare', amount: 2500, date: '2024-01-30', merchant: 'Hospital F' },
      { transactionId: 't8', cardId: 'c1', category: 'Education', amount: 1800, date: '2024-02-02', merchant: 'School G' },
      { transactionId: 't9', cardId: 'c2', category: 'Miscellaneous', amount: 400, date: '2024-02-05', merchant: 'Store H' },
      { transactionId: 't10', cardId: 'c1', category: 'Food & Dining', amount: 900, date: '2024-02-08', merchant: 'Cafe I' }
    ];
    return {
      fetchTransactions: function(userId, dateRange) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(mockTransactions);
        }, 150);
        return deferred.promise;
      }
    };
  }]);
})();