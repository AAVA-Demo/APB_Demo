(function() {
  'use strict';
  angular.module('spendingAnalytics').service('AnalyticsService', ['TransactionFactory', 'CategoryService', '$q', function(TransactionFactory, CategoryService, $q) {
    var self = this;
    self.getSpendingAnalytics = function(userId) {
      return TransactionFactory.fetchTransactions(userId).then(function(transactions) {
        var categorized = CategoryService.categorizeTransactions(transactions);
        var categorySpending = {};
        var monthlyTrends = {};
        categorized.forEach(function(t) {
          if (!categorySpending[t.category]) {
            categorySpending[t.category] = { category: t.category, totalAmount: 0, percentage: 0, transactionCount: 0 };
          }
          categorySpending[t.category].totalAmount += t.amount;
          categorySpending[t.category].transactionCount++;
          var monthKey = t.date.getFullYear() + '-' + String(t.date.getMonth() + 1).padStart(2, '0');
          if (!monthlyTrends[monthKey]) {
            monthlyTrends[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
          }
          monthlyTrends[monthKey].totalSpend += t.amount;
          if (!monthlyTrends[monthKey].categoryBreakdown[t.category]) {
            monthlyTrends[monthKey].categoryBreakdown[t.category] = 0;
          }
          monthlyTrends[monthKey].categoryBreakdown[t.category] += t.amount;
        });
        var totalSpend = Object.values(categorySpending).reduce(function(sum, c) { return sum + c.totalAmount; }, 0);
        Object.values(categorySpending).forEach(function(c) {
          c.percentage = totalSpend > 0 ? (c.totalAmount / totalSpend) * 100 : 0;
        });
        var categoryArray = Object.values(categorySpending);
        var topCategory = categoryArray.reduce(function(top, c) {
          return !top || c.totalAmount > top.totalAmount ? c : top;
        }, null);
        var monthlyArray = Object.values(monthlyTrends).map(function(m) {
          m.categoryBreakdown = Object.keys(m.categoryBreakdown).map(function(cat) {
            return { category: cat, totalAmount: m.categoryBreakdown[cat] };
          });
          return m;
        }).sort(function(a, b) { return a.month.localeCompare(b.month); });
        return {
          categorySpending: categoryArray,
          monthlyTrends: monthlyArray,
          topCategory: topCategory ? topCategory.category : 'N/A',
          totalTransactions: transactions.length
        };
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();