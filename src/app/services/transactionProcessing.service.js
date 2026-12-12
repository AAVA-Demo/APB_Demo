(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionProcessingService', ['$http', function($http) {
      this.calculateMonthlySpend = function() {
        return $http.get('/api/transactions/monthly').then(function(response) {
          return response.data;
        }).catch(function() {
          return {
            monthlySpend: 15420.50,
            outstandingAmount: 8750.25
          };
        });
      };
    }]);
})();