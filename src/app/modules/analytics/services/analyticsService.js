(function() {
  'use strict';
  angular.module('analytics.module')
    .service('analyticsService', ['transactionService', 'dataAnalyticsService', 'categoryFactory', '$q', function(transactionService, dataAnalyticsService, categoryFactory, $q) {
      const self = this;
      self.getSpendingAnalytics = (userId, period) => {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - (period || 12));
        return transactionService.fetchTransactions(userId, startDate, endDate).then(transactions => {
          const enriched = categoryFactory.enrichWithCategories(transactions);
          const categoryBreakdown = dataAnalyticsService.aggregateByCategory(enriched);
          const monthlyTrends = dataAnalyticsService.calculateMonthlyTrends(enriched);
          const totalSpend = enriched.reduce((sum, t) => sum + t.amount, 0);
          return {
            userId: userId,
            period: period + ' months',
            totalSpend: totalSpend,
            categoryBreakdown: categoryBreakdown,
            monthlyTrends: monthlyTrends,
            transactionCount: enriched.length
          };
        });
      };
    }]);
})();