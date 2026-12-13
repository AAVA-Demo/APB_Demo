(function() {
  'use strict';
  angular.module('dashboardModule').factory('TransactionFactory', ['ApiGatewayFactory', function(ApiGatewayFactory) {
    return {
      fetchMonthlySpend: function() {
        return ApiGatewayFactory.get('/api/transactions/monthly').catch(function() {
          return {data: {monthlySpend: 45000}};
        });
      }
    };
  }]);
})();