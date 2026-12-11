(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('CategoryAnalyticsService', ['TransactionDataService', function(TransactionDataService) {
      var self = this;
      self.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var total = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0};
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount += 1;
          total += txn.amount;
        });
        var result = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = total > 0 ? (cat.totalAmount / total * 100).toFixed(2) : 0;
          return cat;
        });
        return result;
      };
      self.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: []};
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        return Object.keys(monthMap).map(function(key) { return monthMap[key]; }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      };
    }]);
})();