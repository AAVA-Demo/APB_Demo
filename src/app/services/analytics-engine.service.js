(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsEngineService', ['TransactionDataService', '$q', function(TransactionDataService, $q) {
      function aggregateByMonth(transactions) {
        var monthMap = new Map();
        transactions.forEach(function(txn) {
          var month = txn.transactionDate.substring(0, 7);
          if (!monthMap.has(month)) {
            monthMap.set(month, 0);
          }
          monthMap.set(month, monthMap.get(month) + txn.amount);
        });
        var trends = [];
        monthMap.forEach(function(totalSpend, month) {
          trends.push({ month: month, totalSpend: totalSpend });
        });
        return trends.sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      }
      function aggregateByCategory(transactions) {
        var categoryMap = new Map();
        transactions.forEach(function(txn) {
          if (!categoryMap.has(txn.category)) {
            categoryMap.set(txn.category, { totalAmount: 0, transactionCount: 0 });
          }
          var cat = categoryMap.get(txn.category);
          cat.totalAmount += txn.amount;
          cat.transactionCount += 1;
        });
        var breakdown = [];
        categoryMap.forEach(function(data, category) {
          breakdown.push({
            category: category,
            totalAmount: data.totalAmount,
            transactionCount: data.transactionCount
          });
        });
        return breakdown;
      }
      return {
        getAnalyticsData: function(params) {
          return TransactionDataService.getTransactions(params)
            .then(function(transactions) {
              return {
                monthlyTrends: aggregateByMonth(transactions),
                categoryBreakdown: aggregateByCategory(transactions),
                transactions: transactions
              };
            });
        }
      };
    }]);
})();