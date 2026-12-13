(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsEngineService', ['TransactionService', '$q', function(TransactionService, $q) {
    var self = this;
    var CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    self.getSpendingInsights = function(dateRange) {
      return TransactionService.getTransactions('user123', dateRange).then(function(transactions) {
        var categoryMap = {};
        var monthlyMap = {};
        var totalSpend = 0;
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
        });
        transactions.forEach(function(t) {
          if (categoryMap[t.category]) {
            categoryMap[t.category].totalAmount += t.amount;
            categoryMap[t.category].transactionCount++;
            totalSpend += t.amount;
          }
          var monthKey = t.transactionDate.getFullYear() + '-' + String(t.transactionDate.getMonth() + 1).padStart(2, '0');
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthlyMap[monthKey].totalSpend += t.amount;
          if (!monthlyMap[monthKey].categoryBreakdown[t.category]) {
            monthlyMap[monthKey].categoryBreakdown[t.category] = 0;
          }
          monthlyMap[monthKey].categoryBreakdown[t.category] += t.amount;
        });
        Object.keys(categoryMap).forEach(function(cat) {
          categoryMap[cat].percentage = totalSpend > 0 ? (categoryMap[cat].totalAmount / totalSpend * 100) : 0;
        });
        return {
          categorySpending: Object.values(categoryMap),
          monthlyTrends: Object.values(monthlyMap).sort(function(a, b) { return a.month.localeCompare(b.month); }),
          totalSpend: totalSpend
        };
      });
    };
    self.getSpendingAnalytics = function(dateRange) {
      return self.getSpendingInsights(dateRange);
    };
  }]);
})();