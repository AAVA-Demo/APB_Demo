(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('TransactionAPIService', ['$http', '$q', TransactionAPIService]);
  function TransactionAPIService($http, $q) {
    var service = {
      getTransactions: getTransactions
    };
    return service;
    function getTransactions() {
      return $http.get('/api/transactions')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API Error fetching transactions:', error);
          return $q.reject(error);
        });
    }
  }
})();