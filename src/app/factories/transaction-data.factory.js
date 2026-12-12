(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .factory('TransactionDataFactory', ['$http', 'API_ENDPOINTS', '$q', function($http, API_ENDPOINTS, $q) {
      var generateMockTransactions = function(months) {
        var transactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = ['Restaurant A', 'Gas Station B', 'Store C', 'Airline D', 'Cinema E', 'Utility F', 'Hospital G', 'School H', 'Other I'];
        for (var m = 0; m < months; m++) {
          var date = new Date();
          date.setMonth(date.getMonth() - m);
          for (var i = 0; i < 15; i++) {
            var catIndex = Math.floor(Math.random() * categories.length);
            transactions.push({
              transactionId: 't' + m + '_' + i,
              cardId: 'c' + (Math.floor(Math.random() * 3) + 1),
              amount: Math.floor(Math.random() * 5000) + 100,
              category: categories[catIndex],
              merchant: merchants[catIndex],
              transactionDate: new Date(date.getFullYear(), date.getMonth(), Math.floor(Math.random() * 28) + 1),
              description: 'Transaction ' + i
            });
          }
        }
        return transactions;
      };
      return {
        getTransactionHistory: function(months) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(generateMockTransactions(months || 12));
          }, 400);
          return deferred.promise;
        }
      };
    }]);
})();