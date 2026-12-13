(function() {
  'use strict';
  angular.module('creditCard.analytics').service('SpendingCalculatorService', [function() {
    var self = this;
    self.calculateCategorySpending = function(transactions) {
      var categoryMap = {};
      var total = 0;
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0 };
        }
        categoryMap[txn.category].totalAmount += txn.amount;
        categoryMap[txn.category].transactionCount++;
        total += txn.amount;
      });
      var result = [];
      for (var cat in categoryMap) {
        categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].totalAmount / total * 100).toFixed(2) : 0;
        result.push(categoryMap[cat]);
      }
      return result;
    };
    self.calculateMonthlyTrends = function(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.date);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
        }
        monthMap[monthKey].totalSpend += txn.amount;
        if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
          monthMap[monthKey].categoryBreakdown[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0 };
        }
        monthMap[monthKey].categoryBreakdown[txn.category].totalAmount += txn.amount;
        monthMap[monthKey].categoryBreakdown[txn.category].transactionCount++;
      });
      var result = [];
      for (var m in monthMap) {
        var breakdown = [];
        for (var c in monthMap[m].categoryBreakdown) {
          breakdown.push(monthMap[m].categoryBreakdown[c]);
        }
        monthMap[m].categoryBreakdown = breakdown;
        result.push(monthMap[m]);
      }
      result.sort(function(a, b) { return a.month.localeCompare(b.month); });
      return result;
    };
  }]);
})();