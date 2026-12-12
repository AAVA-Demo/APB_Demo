(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$cacheFactory', '$q', 'API_CONFIG', function($http, $cacheFactory, $q, API_CONFIG) {
      var cache = $cacheFactory('transactionCache');
      var CACHE_TTL = 300000;
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      function generateMockTransactions(months) {
        var transactions = [];
        var now = new Date();
        var txnId = 1;
        for (var m = 0; m < months; m++) {
          var monthDate = new Date(now.getFullYear(), now.getMonth() - m, 1);
          var daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
          var txnCount = Math.floor(Math.random() * 15) + 10;
          for (var i = 0; i < txnCount; i++) {
            var day = Math.floor(Math.random() * daysInMonth) + 1;
            var txnDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), day);
            transactions.push({
              transactionId: 't' + txnId++,
              cardId: 'c' + (Math.floor(Math.random() * 3) + 1),
              amount: parseFloat((Math.random() * 500 + 10).toFixed(2)),
              date: txnDate.toISOString(),
              category: categories[Math.floor(Math.random() * categories.length)],
              description: 'Transaction ' + txnId,
              merchantName: 'Merchant ' + Math.floor(Math.random() * 100)
            });
          }
        }
        return transactions;
      }
      return {
        getMonthlyTransactions: function() {
          var deferred = $q.defer();
          var cacheKey = 'monthlyTxn';
          var cachedData = cache.get(cacheKey);
          if (cachedData && cachedData.timestamp && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
            deferred.resolve(cachedData.data);
            return deferred.promise;
          }
          var now = new Date();
          var currentMonth = now.getMonth();
          var currentYear = now.getFullYear();
          $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '?month=current')
            .then(function(response) {
              var mockData = generateMockTransactions(1).filter(function(txn) {
                var txnDate = new Date(txn.date);
                return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
              });
              cache.put(cacheKey, {data: mockData, timestamp: Date.now()});
              deferred.resolve(mockData);
            })
            .catch(function(error) {
              var mockData = generateMockTransactions(1).filter(function(txn) {
                var txnDate = new Date(txn.date);
                return txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear;
              });
              cache.put(cacheKey, {data: mockData, timestamp: Date.now()});
              deferred.resolve(mockData);
            });
          return deferred.promise;
        },
        getTransactions: function(months) {
          var deferred = $q.defer();
          var cacheKey = 'txn_' + months;
          var cachedData = cache.get(cacheKey);
          if (cachedData && cachedData.timestamp && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
            deferred.resolve(cachedData.data);
            return deferred.promise;
          }
          $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '?months=' + months)
            .then(function(response) {
              var mockData = generateMockTransactions(months);
              cache.put(cacheKey, {data: mockData, timestamp: Date.now()});
              deferred.resolve(mockData);
            })
            .catch(function(error) {
              var mockData = generateMockTransactions(months);
              cache.put(cacheKey, {data: mockData, timestamp: Date.now()});
              deferred.resolve(mockData);
            });
          return deferred.promise;
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();