(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionProcessingService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.monthlySpend;
      this.getMonthlySpend = function() {
        return $http.get(baseUrl)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching monthly spend:', error);
            return $q.reject(error);
          });
      };
      this.calculateOutstanding = function(transactions) {
        if (!transactions || !Array.isArray(transactions)) {
          return 0;
        }
        return transactions.reduce(function(sum, txn) {
          return sum + (txn.amount || 0);
        }, 0);
      };
    }]);
})();