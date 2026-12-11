(function() {
  'use strict';
  angular.module('app.analytics')
    .service('AnalyticsEngineService', [function() {
      var self = this;
      self.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalSpend: 0, transactionCount: 0};
          }
          categoryMap[txn.category].totalSpend += txn.amount;
          categoryMap[txn.category].transactionCount++;
          total += txn.amount;
        });
        var result = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = total > 0 ? ((cat.totalSpend / total) * 100).toFixed(2) : 0;
          return cat;
        });
        return result;
      };
      self.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var monthKey = txn.transactionDate.getFullYear() + '-' + String(txn.transactionDate.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: {}};
          }
          monthMap[monthKey].totalSpend += txn.amount;
          if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
            monthMap[monthKey].categoryBreakdown[txn.category] = 0;
          }
          monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
        });
        return Object.keys(monthMap).map(function(key) {
          return monthMap[key];
        }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      };
    }]);
})();