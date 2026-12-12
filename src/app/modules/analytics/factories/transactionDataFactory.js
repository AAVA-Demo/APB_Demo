(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('transactionDataFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var API_BASE = '/api/transactions';
      var cache = $cacheFactory('transactionCache');
      var factory = {};
      factory.fetchTransactions = function(userId, dateRange) {
        var cacheKey = 'txn_' + userId + '_' + (dateRange ? dateRange.startDate + '_' + dateRange.endDate : '12months');
        var cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        var params = {userId: userId, range: '12months'};
        return $http.get(API_BASE, {params: params})
          .then(function(response) {
            var transactions = response.data.transactions || [];
            cache.put(cacheKey, transactions);
            return transactions;
          })
          .catch(function() {
            var mockTransactions = [];
            var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
            var merchants = ['Starbucks', 'Shell Gas', 'Amazon', 'Delta Airlines', 'Netflix', 'Electric Company', 'City Hospital', 'University', 'Misc Store'];
            for (var i = 0; i < 100; i++) {
              var catIndex = Math.floor(Math.random() * categories.length);
              var monthOffset = Math.floor(Math.random() * 12);
              var txnDate = new Date();
              txnDate.setMonth(txnDate.getMonth() - monthOffset);
              mockTransactions.push({
                transactionId: 'txn-' + (1000 + i),
                cardId: 'card-00' + (Math.floor(Math.random() * 3) + 1),
                userId: userId,
                merchantName: merchants[catIndex],
                merchantCode: 'MCC' + (5000 + catIndex),
                amount: Math.floor(Math.random() * 500) + 10,
                currency: 'USD',
                transactionDate: txnDate,
                category: categories[catIndex],
                description: 'Purchase at ' + merchants[catIndex],
                status: 'Posted'
              });
            }
            cache.put(cacheKey, mockTransactions);
            return mockTransactions;
          });
      };
      return factory;
    }]);
})();