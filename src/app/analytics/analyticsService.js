(function() {
  'use strict';
  angular.module('analyticsModule', [])
    .service('analyticsService', ['transactionDataFactory', 'dataAggregationService', 'authService', '$q', function(transactionDataFactory, dataAggregationService, authService, $q) {
      this.getSpendingAnalytics = function(dateRange) {
        return authService.getCurrentUserId().then(function(userId) {
          return transactionDataFactory.fetchTransactions(userId, dateRange || {});
        }).then(function(transactions) {
          var categoryData = dataAggregationService.aggregateByCategory(transactions);
          var trendData = dataAggregationService.aggregateByMonth(transactions);
          return {
            categoryData: categoryData,
            trendData: trendData
          };
        });
      };
    }]);
})();