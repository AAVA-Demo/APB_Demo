(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['AggregationService', 'CategoryService', function(AggregationService, CategoryService) {
    var self = this;
    self.generateAnalytics = function(aggregatedData) {
      var totalSpend = aggregatedData.reduce(function(sum, item) {
        return sum + item.totalAmount;
      }, 0);
      var transactionCount = aggregatedData.reduce(function(sum, item) {
        return sum + item.transactionCount;
      }, 0);
      var monthlyTrends = [];
      aggregatedData.forEach(function(catData) {
        if (catData.monthlyTrend) {
          catData.monthlyTrend.forEach(function(trend) {
            monthlyTrends.push({
              month: trend.month,
              amount: trend.amount,
              category: catData.category
            });
          });
        }
      });
      return {
        categoryBreakdown: aggregatedData,
        monthlyTrends: monthlyTrends,
        totalSpend: totalSpend,
        transactionCount: transactionCount
      };
    };
    self.processTransactionData = function(transactions) {
      return AggregationService.aggregateByCategory(transactions);
    };
  }]);
})();