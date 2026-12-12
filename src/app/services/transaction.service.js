(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      this.getMonthlySpend = function() {
        return $http.get(API_ENDPOINTS.monthlyTransactions)
          .then(function(response) {
            return response.data.totalSpend || 0;
          })
          .catch(function() {
            return $q.resolve(0);
          });
      };
    }]);
})();