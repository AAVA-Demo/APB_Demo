(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var mockTransactions = [];
      for (var i = 0; i < 150; i++) {
        var monthOffset = Math.floor(Math.random() * 12);
        var date = new Date();
        date.setMonth(date.getMonth() - monthOffset);
        mockTransactions.push({
          transactionId: 'T' + (1000 + i),
          cardId: 'C00' + (Math.floor(Math.random() * 3) + 1),
          amount: Math.floor(Math.random() * 5000) + 100,
          date: date,
          category: categories[Math.floor(Math.random() * categories.length)],
          description: 'Transaction ' + i
        });
      }
      return {
        fetchTransactions: function(dateRange) {
          var deferred = $q.defer();
          setTimeout(function() {
            var filtered = mockTransactions.filter(function(txn) {
              if (dateRange && dateRange.startDate && dateRange.endDate) {
                return txn.date >= dateRange.startDate && txn.date <= dateRange.endDate;
              }
              return true;
            });
            deferred.resolve(angular.copy(filtered));
          }, 400);
          return deferred.promise;
        }
      };
    }]);
})();