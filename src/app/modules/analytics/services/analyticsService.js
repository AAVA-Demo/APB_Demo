(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('analyticsService', ['transactionService', 'categorizationService', 'trendAnalysisService', '$q', function(transactionService, categorizationService, trendAnalysisService, $q) {
      this.getSpendingAnalytics = function(dateRange) {
        return transactionService.getTransactions(dateRange)
          .then(function(transactions) {
            const categorized = categorizationService.categorizeTransactions(transactions);
            const categorySpending = categorizationService.aggregateByCategory(categorized);
            const monthlyTrends = trendAnalysisService.calculateMonthlyTrends(categorized);
            return {
              categorySpending: categorySpending,
              monthlyTrends: monthlyTrends,
              totalTransactions: transactions.length
            };
          })
          .catch(function(error) {
            console.error('Error aggregating analytics:', error);
            return $q.reject(error);
          });
      };
    }]);
})();