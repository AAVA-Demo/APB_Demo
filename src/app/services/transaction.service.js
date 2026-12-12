(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      this.getMonthlySpend = function() {
        return $http.get(API_ENDPOINTS.monthlyTransactions).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      this.getTransactions = function(filters) {
        var params = filters || {};
        return $http.get(API_ENDPOINTS.transactions, {params: params}).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      this.getMonthlyTrends = function() {
        return $http.get(API_ENDPOINTS.transactions + '/trends').then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();