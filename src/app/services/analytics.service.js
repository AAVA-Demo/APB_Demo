(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', AnalyticsService);
  AnalyticsService.$inject = ['TransactionDataFactory', 'CategoryAggregationService', 'TimeSeriesService'];
  function AnalyticsService(TransactionDataFactory, CategoryAggregationService, TimeSeriesService) {
    this.getSpendingAnalytics = getSpendingAnalytics;
    function getSpendingAnalytics(userId, dateRange) {
      return TransactionDataFactory.fetchTransactions(userId, dateRange).then(function(transactions) {
        var categorySpending = CategoryAggregationService.aggregateByCategory(transactions);
        var monthlyTrends = TimeSeriesService.calculateMonthlyTrends(transactions);
        return {
          categorySpending: categorySpending,
          monthlyTrends: monthlyTrends
        };
      });
    }
  }
})();