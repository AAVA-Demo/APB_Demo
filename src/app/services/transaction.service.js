(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = this;
    service.getTransactions = function(params) {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, { params: params })
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
  }]);
})();