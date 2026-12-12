(function() {
  'use strict';
  angular.module('analytics.module')
    .factory('TransactionDataFactory', ['$http', '$q', '$cacheFactory', 'API_BASE_URL', function($http, $q, $cacheFactory, API_BASE_URL) {
      var cache = $cacheFactory('transactionDataCache');
      var factory = {};
      factory.getTransactions = function(timePeriod) {
        var cacheKey = 'transactions_' + timePeriod;
        var cachedData = cache.get(cacheKey);
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get(API_BASE_URL + '/api/transactions', {
          params: { period: timePeriod }
        })
        .then(function(response) {
          cache.put(cacheKey, response.data);
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
      };
      return factory;
    }]);
})();