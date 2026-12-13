(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TransactionDataService', ['$http', '$q', 'API_ENDPOINT', TransactionDataService]);
  function TransactionDataService($http, $q, API_ENDPOINT) {
    var service = {
      getTransactions: getTransactions
    };
    var cachedTransactions = null;
    return service;
    function getTransactions() {
      if (cachedTransactions) {
        return $q.resolve(cachedTransactions);
      }
      return $http.get(API_ENDPOINT + '/api/transactions')
        .then(function(response) {
          cachedTransactions = response.data;
          return cachedTransactions;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();