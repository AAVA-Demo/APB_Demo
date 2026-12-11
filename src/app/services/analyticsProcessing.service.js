(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsProcessingService', [function() {
      var self = this;
      self.calculateMonthlyTrend = function(transactions) {
        var monthlyMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.date);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = 0;
          }
          monthlyMap[monthKey] += txn.amount;
        });
        var result = [];
        for (var month in monthlyMap) {
          result.push({
            month: month,
            totalSpend: parseFloat(monthlyMap[month].toFixed(2))
          });
        }
        return result.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      };
      self.calculateCategorySpend = function(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = 0;
          }
          categoryMap[cat] += txn.amount;
          total += txn.amount;
        });
        var result = [];
        for (var cat in categoryMap) {
          result.push({
            category: cat,
            totalAmount: parseFloat(categoryMap[cat].toFixed(2)),
            percentage: parseFloat(((categoryMap[cat] / total) * 100).toFixed(2))
          });
        }
        return result.sort(function(a, b) {
          return b.totalAmount - a.totalAmount;
        });
      };
    }]);
})();