(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('TransactionDataService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      const cache = $cacheFactory('transactionCache', { capacity: 10 });
      this.fetchTransactions = function(userId, months) {
        const deferred = $q.defer();
        const cacheKey = 'txn_' + userId + '_' + months;
        const cached = cache.get(cacheKey);
        if (cached) {
          deferred.resolve(cached);
          return deferred.promise;
        }
        const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        const mockTransactions = [];
        const now = new Date();
        for (let i = 0; i < 100; i++) {
          const daysAgo = Math.floor(Math.random() * (months * 30));
          const txnDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
          mockTransactions.push({
            transactionId: 'txn' + i,
            cardId: 'card00' + (Math.floor(Math.random() * 3) + 1),
            amount: Math.floor(Math.random() * 5000) + 100,
            category: categories[Math.floor(Math.random() * categories.length)],
            transactionDate: txnDate,
            description: 'Transaction ' + i,
            merchantName: 'Merchant ' + i
          });
        }
        setTimeout(function() {
          cache.put(cacheKey, mockTransactions);
          deferred.resolve(mockTransactions);
        }, 800);
        return deferred.promise;
      };
    }]);
})();