(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      const cache = $cacheFactory('transactionCache');
      const CACHE_TTL = 300000;
      this.getTransactions = function(months) {
        const cacheKey = 'transactions_' + months;
        const cached = cache.get(cacheKey);
        if (cached && cached.timestamp && (Date.now() - cached.timestamp) < CACHE_TTL) {
          return $q.resolve(cached.data);
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, {
          params: { months: months || 12 }
        })
          .then(response => {
            cache.put(cacheKey, {
              data: response.data,
              timestamp: Date.now()
            });
            return response.data;
          })
          .catch(error => {
            console.error('Transaction fetch failed:', error);
            return [];
          });
      };
    }]);
})();