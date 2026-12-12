(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('transactionAnalyticsService', ['transactionDataService', 'categoryClassificationService', '$q', function(transactionDataService, categoryClassificationService, $q) {
      this.getSpendingAnalytics = function(dateRange) {
        return transactionDataService.getTransactions(dateRange.startDate, dateRange.endDate)
          .then(function(transactions) {
            var categorized = categoryClassificationService.classifyTransactions(transactions);
            var monthlyTrends = computeMonthlyTrends(categorized);
            var categoryBreakdown = computeCategoryBreakdown(categorized);
            return {
              monthlyTrends: monthlyTrends,
              categoryBreakdown: categoryBreakdown
            };
          });
      };
      function computeMonthlyTrends(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var month = txn.transactionDate ? txn.transactionDate.substring(0, 7) : 'Unknown';
          if (!monthMap[month]) {
            monthMap[month] = { month: month, totalSpend: 0, transactionCount: 0 };
          }
          monthMap[month].totalSpend += txn.amount || 0;
          monthMap[month].transactionCount++;
        });
        return Object.keys(monthMap).map(function(key) {
          return monthMap[key];
        }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      }
      function computeCategoryBreakdown(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[cat].totalAmount += txn.amount || 0;
          categoryMap[cat].transactionCount++;
          total += txn.amount || 0;
        });
        return Object.keys(categoryMap).map(function(key) {
          var item = categoryMap[key];
          item.percentage = total > 0 ? (item.totalAmount / total * 100).toFixed(2) : 0;
          return item;
        });
      }
    }]);
})();