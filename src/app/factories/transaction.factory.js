(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionFactory', ['$http', '$q', '$cacheFactory', 'API_ENDPOINTS', function($http, $q, $cacheFactory, API_ENDPOINTS) {
      var cache = $cacheFactory('transactionCache');
      var factory = {};
      factory.fetchTransactions = function(startDate, endDate) {
        var deferred = $q.defer();
        var cacheKey = 'txn_' + startDate + '_' + endDate;
        var cachedData = cache.get(cacheKey);
        if (cachedData) {
          deferred.resolve(cachedData);
          return deferred.promise;
        }
        var url = API_ENDPOINTS.TRANSACTIONS + '?start=' + startDate + '&end=' + endDate;
        $http.get(url)
          .then(function(response) {
            var transactions = response.data;
            cache.put(cacheKey, transactions);
            deferred.resolve(transactions);
          })
          .catch(function(error) {
            var mockTransactions = generateMockTransactions(100);
            cache.put(cacheKey, mockTransactions);
            deferred.resolve(mockTransactions);
          });
        return deferred.promise;
      };
      function generateMockTransactions(count) {
        var transactions = [];
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var merchants = ['Restaurant ABC', 'Gas Station XYZ', 'Shopping Mall', 'Airline Booking', 'Movie Theater', 'Electric Company', 'Pharmacy', 'University', 'Online Store'];
        for (var i = 0; i < count; i++) {
          var randomDate = new Date();
          randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 90));
          transactions.push({
            transactionId: 'txn' + i,
            cardId: 'card' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.random() * 500 + 10,
            category: categories[Math.floor(Math.random() * categories.length)],
            merchant: merchants[Math.floor(Math.random() * merchants.length)],
            transactionDate: randomDate,
            description: 'Transaction ' + i
          });
        }
        return transactions;
      }
      return factory;
    }]);
})();