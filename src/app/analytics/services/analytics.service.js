(function() {
  'use strict';
  angular.module('app.analytics')
    .service('AnalyticsService', ['TransactionDataService', 'AnalyticsEngineService', '$q', function(TransactionDataService, AnalyticsEngineService, $q) {
      var self = this;
      self.getCategorySpending = function(monthRange) {
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - (monthRange || 12));
        return TransactionDataService.fetchTransactions(startDate, endDate).then(function(transactions) {
          return {
            categorySpending: AnalyticsEngineService.aggregateByCategory(transactions),
            monthlyTrends: AnalyticsEngineService.aggregateByMonth(transactions)
          };
        });
      };
    }]);
})();