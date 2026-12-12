(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', TransactionDataFactory);
  TransactionDataFactory.$inject = ['$http', '$q'];
  function TransactionDataFactory($http, $q) {
    var cache = {};
    var factory = {
      getTransactions: getTransactions
    };
    return factory;
    function getTransactions(dateRange) {
      var cacheKey = JSON.stringify(dateRange);
      if (cache[cacheKey] && cache[cacheKey].timestamp && (Date.now() - cache[cacheKey].timestamp < 300000)) {
        return $q.resolve(cache[cacheKey].data);
      }
      var params = {};
      if (dateRange && dateRange.from) {
        params.from = dateRange.from;
      }
      if (dateRange && dateRange.to) {
        params.to = dateRange.to;
      }
      return $http.get('/api/transactions', { params: params })
        .then(function(response) {
          cache[cacheKey] = {
            data: response.data,
            timestamp: Date.now()
          };
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();