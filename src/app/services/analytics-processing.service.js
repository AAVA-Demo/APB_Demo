(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsProcessingService', ['CategoryFactory', function(CategoryFactory) {
    var service = this;
    service.processSpendingData = function(transactions, categories) {
      var categoryMap = {};
      var monthlyMap = {};
      categories.forEach(function(cat) {
        categoryMap[cat] = { categoryName: cat, totalSpend: 0, transactionCount: 0, percentage: 0 };
      });
      var totalSpend = 0;
      transactions.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (categoryMap[cat]) {
          categoryMap[cat].totalSpend += txn.amount;
          categoryMap[cat].transactionCount++;
        }
        totalSpend += txn.amount;
        var monthKey = txn.date.substring(0, 7);
        if (!monthlyMap[monthKey]) {
          monthlyMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
        }
        monthlyMap[monthKey].totalSpend += txn.amount;
        if (!monthlyMap[monthKey].categoryBreakdown[cat]) {
          monthlyMap[monthKey].categoryBreakdown[cat] = 0;
        }
        monthlyMap[monthKey].categoryBreakdown[cat] += txn.amount;
      });
      Object.keys(categoryMap).forEach(function(key) {
        if (totalSpend > 0) {
          categoryMap[key].percentage = (categoryMap[key].totalSpend / totalSpend * 100).toFixed(2);
        }
      });
      var categoryData = Object.keys(categoryMap).map(function(key) {
        return categoryMap[key];
      });
      var monthlyTrends = Object.keys(monthlyMap).map(function(key) {
        return monthlyMap[key];
      }).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
      return { categoryData: categoryData, monthlyTrends: monthlyTrends };
    };
  }]);
})();