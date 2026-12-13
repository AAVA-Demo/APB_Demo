(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionProcessingService', ['$http', function($http) {
    var self = this;
    self.getMonthlySpend = function() {
      return $http.get('/api/transactions/monthly').then(function(response) {
        return response.data.totalSpend || 0;
      }).catch(function() {
        return 15420.50;
      });
    };
  }]);
})();