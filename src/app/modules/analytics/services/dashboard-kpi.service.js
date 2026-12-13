(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('DashboardKpiService', ['ApiFactory', function(ApiFactory) {
      this.getMonthlySpend = function() {
        return ApiFactory.get('/api/transactions/monthly').then(function(response) {
          return response.data.monthlySpend || 0;
        });
      };
    }]);
})();