(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('DataAnalyticsService', ['TransactionDataFactory', 'CategoryClassificationService', '$q', function(TransactionDataFactory, CategoryClassificationService, $q) {
      var self = this;
      self.getSpendingAnalytics = function() {
        return TransactionDataFactory.getTransactionHistory(12).then(function(transactions) {
          var categorized = CategoryClassificationService.categorizeTransactions(transactions);
          var categoryTotals = {};
          var monthlyData = {};
          categorized.forEach(function(t) {
            var cat = t.category || 'Miscellaneous';
            categoryTotals[cat] = (categoryTotals[cat] || 0) + t.amount;
            var month = t.transactionDate.toISOString().substring(0, 7);
            if (!monthlyData[month]) monthlyData[month] = 0;
            monthlyData[month] += t.amount;
          });
          var totalSpend = Object.values(categoryTotals).reduce(function(a, b) { return a + b; }, 0);
          var categoryBreakdown = Object.keys(categoryTotals).map(function(cat) {
            return {
              category: cat,
              totalAmount: categoryTotals[cat],
              percentage: totalSpend > 0 ? (categoryTotals[cat] / totalSpend * 100).toFixed(1) : 0
            };
          });
          var monthlyTrends = Object.keys(monthlyData).sort().map(function(month) {
            return { month: month, totalSpend: monthlyData[month] };
          });
          return {
            categoryBreakdown: categoryBreakdown,
            monthlyTrends: monthlyTrends,
            totalSpend: totalSpend
          };
        });
      };
    }]);
})();