(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const self = this;
      self.getTransactions = function(dateRange) {
        const params = {};
        if (dateRange) {
          params.from = dateRange.from;
          params.to = dateRange.to;
        }
        return $http.get(API_CONFIG.baseUrl + '/transactions', { params: params, timeout: API_CONFIG.timeout })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getTransactionsByCategory = function(category) {
        return $http.get(API_CONFIG.baseUrl + '/transactions', { params: { category: category } })
          .then(function(response) {
            return response.data;
          });
      };
      self.getTransactionById = function(transactionId) {
        return $http.get(API_CONFIG.baseUrl + '/transactions/' + transactionId)
          .then(function(response) {
            return response.data;
          });
      };
    }]);
})();