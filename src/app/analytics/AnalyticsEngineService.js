(function() {
  'use strict';
  angular.module('spendingAnalytics').service('AnalyticsEngineService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
    this.getSpendingAnalytics = function(startDate, endDate) {
      return TransactionDataFactory.fetchTransactions(startDate, endDate).then(function(transactions) {
        const categoryMap = new Map();
        const monthMap = new Map();
        transactions.forEach(function(txn) {
          if (!categoryMap.has(txn.category)) {
            categoryMap.set(txn.category, { category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0 });
          }
          const catData = categoryMap.get(txn.category);
          catData.totalAmount += txn.amount;
          catData.transactionCount++;
          const monthKey = txn.transactionDate.substring(0, 7);
          if (!monthMap.has(monthKey)) {
            monthMap.set(monthKey, { month: monthKey, totalSpend: 0, categoryBreakdown: [] });
          }
          monthMap.get(monthKey).totalSpend += txn.amount;
        });
        const totalSpend = Array.from(categoryMap.values()).reduce(function(sum, cat) { return sum + cat.totalAmount; }, 0);
        categoryMap.forEach(function(cat) {
          cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend) * 100 : 0;
        });
        return {
          categorySpend: Array.from(categoryMap.values()),
          monthlyTrend: Array.from(monthMap.values()).sort(function(a, b) { return a.month.localeCompare(b.month); })
        };
      });
    };
  }]);
})();