(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsComputeService', ['CategoryEngineFactory', function(CategoryEngineFactory) {
      var self = this;
      self.computeCategorySpending = function(transactions) {
        var categoryMap = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          var category = txn.category;
          if (!categoryMap[category]) {
            categoryMap[category] = {category: category, totalAmount: 0, transactionCount: 0, percentage: 0};
          }
          categoryMap[category].totalAmount += txn.amount;
          categoryMap[category].transactionCount++;
          totalSpend += txn.amount;
        });
        var categoryData = [];
        for (var cat in categoryMap) {
          categoryMap[cat].percentage = totalSpend > 0 ? (categoryMap[cat].totalAmount / totalSpend * 100).toFixed(2) : 0;
          categoryData.push(categoryMap[cat]);
        }
        return categoryData;
      };
      self.computeMonthlyTrends = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthMap[monthKey].totalSpend += txn.amount;
          if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
            monthMap[monthKey].categoryBreakdown[txn.category] = 0;
          }
          monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
        });
        var monthlyTrends = [];
        for (var month in monthMap) {
          var categoryBreakdown = [];
          for (var cat in monthMap[month].categoryBreakdown) {
            categoryBreakdown.push({category: cat, totalAmount: monthMap[month].categoryBreakdown[cat]});
          }
          monthlyTrends.push({month: month, totalSpend: monthMap[month].totalSpend, categoryBreakdown: categoryBreakdown});
        }
        monthlyTrends.sort(function(a, b) { return a.month.localeCompare(b.month); });
        return monthlyTrends;
      };
    }]);
})();