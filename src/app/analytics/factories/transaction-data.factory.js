(function() {
  'use strict';
  angular.module('analytics.module')
    .factory('TransactionDataFactory', ['$http', '$q', '$cacheFactory', TransactionDataFactory]);
  function TransactionDataFactory($http, $q, $cacheFactory) {
    const cache = $cacheFactory('transactionCache');
    const CACHE_TTL = 300000;
    const factory = {};
    factory.getTransactions = function(months) {
      const cacheKey = 'transactions_' + months;
      const cached = cache.get(cacheKey);
      if (cached && cached.timestamp && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return $q.resolve(cached.data);
      }
      return $http.get('/api/transactions', { params: { months: months } }).then(function(response) {
        const data = response.data;
        cache.put(cacheKey, { data: data, timestamp: Date.now() });
        return data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    return factory;
  }
})();