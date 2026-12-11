(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      var API_BASE = '/api';
      var cache = null;
      var cacheTime = null;
      var CACHE_DURATION = 300000;
      this.getTransactions = function(startDate, endDate) {
        if (cache && cacheTime && (Date.now() - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        return $http.get(API_BASE + '/transactions', {
          params: {
            start: startDate.toISOString(),
            end: endDate.toISOString()
          }
        })
        .then(function(response) {
          cache = response.data;
          cacheTime = Date.now();
          return cache;
        })
        .catch(function(error) {
          if (error.status === -1) {
            var mockTransactions = generateMockTransactions();
            cache = mockTransactions;
            cacheTime = Date.now();
            return $q.resolve(mockTransactions);
          }
          return $q.reject(error);
        });
      };
      function generateMockTransactions() {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var transactions = [];
        var now = new Date();
        for (var i = 0; i < 100; i++) {
          var date = new Date(now.getFullYear(), now.getMonth() - Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
          transactions.push({
            transactionId: 't' + i,
            cardId: 'c' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            category: categories[Math.floor(Math.random() * categories.length)],
            merchant: 'Merchant ' + i,
            transactionDate: date,
            description: 'Transaction ' + i
          });
        }
        return transactions;
      }
    }]);
})();