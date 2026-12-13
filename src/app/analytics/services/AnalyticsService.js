(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsService', ['TransactionFactory', 'TrendCalculationService', '$q', function(TransactionFactory, TrendCalculationService, $q) {
    this.getAnalyticsData = function(dateRange, category) {
      const params = {
        start: dateRange.start.toISOString(),
        end: dateRange.end.toISOString()
      };
      if (category) {
        params.category = category;
      }
      return TransactionFactory.getTransactions(params).$promise.then(function(transactions) {
        const monthlyTrends = TrendCalculationService.calculateMonthlyTrends(transactions);
        const categoryBreakdown = TrendCalculationService.calculateCategoryBreakdown(transactions);
        const totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
        return {
          monthlyTrends: monthlyTrends,
          categoryBreakdown: categoryBreakdown,
          totalSpend: totalSpend,
          dateRange: dateRange
        };
      });
    };
  }]);
})();