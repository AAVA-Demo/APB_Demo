(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('analyticsDashboardService', ['$q', 'transactionDataService', 'analyticsEngineService', function($q, transactionDataService, analyticsEngineService) {
      this.getAnalytics = function(userId, dateRange) {
        return transactionDataService.fetchTransactions(userId, dateRange).then(function(transactions) {
          return analyticsEngineService.processAnalytics(transactions);
        });
      };
    }]);
})();