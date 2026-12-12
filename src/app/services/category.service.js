(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', [function() {
      var self = this;
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      self.getCategories = function() {
        return angular.copy(categories);
      };
      self.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = { category: cat, totalSpend: 0, transactionCount: 0, percentage: 0, monthlyBreakdown: [] };
          }
          categoryMap[cat].totalSpend += txn.amount;
          categoryMap[cat].transactionCount++;
          totalSpend += txn.amount;
        });
        var result = [];
        for (var cat in categoryMap) {
          if (categoryMap.hasOwnProperty(cat)) {
            categoryMap[cat].percentage = totalSpend > 0 ? Math.round((categoryMap[cat].totalSpend / totalSpend) * 100) : 0;
            result.push(categoryMap[cat]);
          }
        }
        return result.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
      };
      self.getMonthlyTrend = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var monthKey = txn.transactionDate.getFullYear() + '-' + (txn.transactionDate.getMonth() + 1);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0 };
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        var result = [];
        for (var month in monthMap) {
          if (monthMap.hasOwnProperty(month)) {
            result.push(monthMap[month]);
          }
        }
        return result.sort(function(a, b) { return a.month.localeCompare(b.month); });
      };
    }]);
})();