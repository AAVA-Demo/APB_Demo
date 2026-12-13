(function() {
  'use strict';
  angular.module('app.analytics').factory('TransactionDataFactory', ['$q', function($q) {
    var factory = {};
    factory.fetchTransactions = function(userId, dateRange) {
      var deferred = $q.defer();
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var mockTransactions = [];
      for (var i = 0; i < 100; i++) {
        mockTransactions.push({
          transactionId: 'txn' + i,
          cardId: 'card00' + (Math.floor(Math.random() * 4) + 1),
          amount: Math.floor(Math.random() * 5000) + 100,
          currency: 'INR',
          transactionDate: new Date(2024, Math.floor(Math.random() * 3), Math.floor(Math.random() * 28) + 1),
          category: categories[Math.floor(Math.random() * categories.length)],
          merchantName: 'Merchant ' + i,
          description: 'Transaction ' + i
        });
      }
      setTimeout(function() {
        deferred.resolve(mockTransactions);
      }, 500);
      return deferred.promise;
    };
    return factory;
  }]);
})();