(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      var cache = null;
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      function generateMockTransactions() {
        var transactions = [];
        var now = new Date();
        for (var i = 0; i < 120; i++) {
          var date = new Date(now.getFullYear(), now.getMonth() - Math.floor(i / 10), Math.floor(Math.random() * 28) + 1);
          transactions.push({
            transactionId: 'TXN' + (1000 + i),
            cardId: 'C00' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            category: categories[Math.floor(Math.random() * categories.length)],
            transactionDate: date,
            merchantName: 'Merchant ' + i,
            description: 'Transaction ' + i
          });
        }
        return transactions;
      }
      self.getTransactions = function(months) {
        var deferred = $q.defer();
        if (cache) {
          deferred.resolve(angular.copy(cache));
        } else {
          setTimeout(function() {
            cache = generateMockTransactions();
            deferred.resolve(angular.copy(cache));
          }, 500);
        }
        return deferred.promise;
      };
    }]);
})();