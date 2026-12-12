(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('transactionService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      const API_BASE = '/api/transactions';
      const cache = $cacheFactory('transactionCache');
      return {
        getTransactions: function(dateRange) {
          const cacheKey = dateRange ? dateRange.from + '_' + dateRange.to : 'all';
          const cached = cache.get(cacheKey);
          if (cached) {
            return $q.resolve(cached);
          }
          const params = dateRange ? '?from=' + dateRange.from + '&to=' + dateRange.to : '';
          return $http.get(API_BASE + params)
            .then(function(response) {
              const data = response.data || [];
              cache.put(cacheKey, data);
              return data;
            })
            .catch(function(error) {
              console.error('Error fetching transactions:', error);
              return $q.reject(error);
            });
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();