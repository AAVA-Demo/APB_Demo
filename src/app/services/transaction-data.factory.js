(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$cacheFactory', '$q', function($http, $cacheFactory, $q) {
      const cache = $cacheFactory('transactionCache');
      const API_BASE = '/api/transactions';
      return {
        getTransactions: function(userId, months) {
          const cacheKey = userId + '_' + months;
          const cachedData = cache.get(cacheKey);
          if (cachedData) {
            return $q.resolve(cachedData);
          }
          return $http.get(API_BASE, { params: { userId: userId, months: months || 12 } })
            .then(function(response) {
              cache.put(cacheKey, response.data);
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching transaction data:', error);
              return $q.reject(error);
            });
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
  TransactionDataFactory.$inject = ['$http', '$cacheFactory', '$q'];
})();