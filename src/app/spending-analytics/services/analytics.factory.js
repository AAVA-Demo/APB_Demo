(function() {
  'use strict';
  angular.module('spendingAnalytics').factory('AnalyticsFactory', ['TransactionService', function(TransactionService) {
    return {
      aggregateByCategory: function(transactions) {
        var categoryMap = {};
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
        });
        var total = transactions.reduce(function(sum, txn) { return sum + txn.amount; }, 0);
        var categories = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = total > 0 ? (cat.totalAmount / total * 100).toFixed(1) : 0;
          return cat;
        });
        return categories;
      },
      aggregateByMonth: function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
          }
          monthMap[monthKey].totalSpend += txn.amount;
          monthMap[monthKey].transactions.push(txn);
        });
        var months = Object.keys(monthMap).sort().map(function(key) {
          return { month: key, totalSpend: monthMap[key].totalSpend };
        });
        return months;
      }
    };
  }]);
})();