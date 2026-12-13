(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionAggregationService', ['$http', '$q', function($http, $q) {
    this.getMonthlySpend = function() {
      return $http.get('/api/transactions/monthly').then(function(response) {
        return response.data.monthlySpend || 0;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();