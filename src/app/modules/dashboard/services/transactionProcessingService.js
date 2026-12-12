(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('transactionProcessingService', ['$http', function($http) {
      const API_BASE = '/api/transactions';
      this.getMonthlySpend = function() {
        return $http.get(API_BASE + '/monthly-spend')
          .then(function(response) {
            return response.data.totalSpend || 0;
          })
          .catch(function(error) {
            console.error('Error fetching monthly spend:', error);
            return 0;
          });
      };
      this.getOutstandingTransactions = function() {
        return $http.get(API_BASE + '/outstanding')
          .then(function(response) { return response.data; })
          .catch(function() { return []; });
      };
    }]);
})();