(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', [function() {
      var self = this;
      self.analyzeCategorySpending = function(transactions) {
        if (!transactions || transactions.length === 0) {
          return [];
        }
        var categoryMap = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {
              category: txn.category,
              totalAmount: 0,
              transactionCount: 0
            };
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
          totalSpend += txn.amount;
        });
        var categoryArray = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
          return cat;
        });
        categoryArray.sort(function(a, b) {
          return b.totalAmount - a.totalAmount;
        });
        return categoryArray;
      };
      self.calculateMonthlyTrends = function(transactions) {
        if (!transactions || transactions.length === 0) {
          return [];
        }
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {
              month: monthKey,
              totalSpend: 0,
              categoryBreakdown: {}
            };
          }
          monthMap[monthKey].totalSpend += txn.amount;
          if (!monthMap[monthKey].categoryBreakdown[txn.category]) {
            monthMap[monthKey].categoryBreakdown[txn.category] = 0;
          }
          monthMap[monthKey].categoryBreakdown[txn.category] += txn.amount;
        });
        var monthArray = Object.keys(monthMap).map(function(key) {
          return monthMap[key];
        });
        monthArray.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
        return monthArray;
      };
    }]);
})();