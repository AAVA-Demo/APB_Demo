(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'apiEndpoints', function($http, $q, apiEndpoints) {
      this.getMonthlySpend = function() {
        return $http.get(apiEndpoints.monthlyTransactions)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching monthly spend:', error);
            return $q.reject(error);
          });
      };
    }]);
})();