(function() {
  'use strict';
  angular.module('dashboard')
    .service('transactionProcessingService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.fetchTransactionSummary = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactionSummary)
          .then(function(response) {
            return response.data || generateMockSummary();
          })
          .catch(function(error) {
            console.error('Error fetching transaction summary:', error);
            return generateMockSummary();
          });
      };

      function generateMockSummary() {
        return {
          monthlySpend: 4250,
          outstandingAmount: 16500
        };
      }
    }]);
})();