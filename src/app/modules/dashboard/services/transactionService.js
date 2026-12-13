(function() {
  'use strict';
  angular.module('dashboardModule').factory('transactionService', ['apiGatewayService', '$q', function(apiGatewayService, $q) {
    return {
      getMonthlySpend: function() {
        return apiGatewayService.get('/api/transactions/monthly').then(function(data) {
          return data || {monthlySpend: 13700, transactionCount: 42};
        });
      }
    };
  }]);
})();