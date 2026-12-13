(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsService', ['TransactionDataFactory', 'DataAggregationService', '$q', AnalyticsService]);

  function AnalyticsService(TransactionDataFactory, DataAggregationService, $q) {
    var self = this;

    self.getSpendingAnalytics = function(userId, dateRange) {
      return TransactionDataFactory.getTransactions({
        userId: userId,
        start: dateRange.start,
        end: dateRange.end
      }).$promise
        .then(function(transactions) {
          var monthlyTrends = DataAggregationService.aggregateByMonth(transactions);
          var categoryBreakdown = DataAggregationService.aggregateByCategory(transactions);
          var totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          return {
            monthlyTrends: monthlyTrends,
            categoryBreakdown: categoryBreakdown,
            totalSpend: totalSpend,
            dateRange: dateRange
          };
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    };
  }
})();