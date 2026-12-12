(function() {
  'use strict';
  angular.module('creditCardApp').service('analyticsService', ['transactionFactory', '$q', function(transactionFactory, $q) {
    const self = this;
    self.aggregateSpendingData = function() {
      return transactionFactory.fetchTransactions(12).then(function(transactions) {
        const categorySpend = {};
        const monthlyTrend = {};
        transactions.forEach(function(txn) {
          if (!categorySpend[txn.category]) {
            categorySpend[txn.category] = { category: txn.category, totalSpend: 0, transactionCount: 0 };
          }
          categorySpend[txn.category].totalSpend += txn.amount;
          categorySpend[txn.category].transactionCount += 1;
          const monthKey = txn.date.substring(0, 7);
          if (!monthlyTrend[monthKey]) {
            monthlyTrend[monthKey] = { month: monthKey, totalSpend: 0 };
          }
          monthlyTrend[monthKey].totalSpend += txn.amount;
        });
        return {
          categorySpend: Object.values(categorySpend),
          monthlyTrend: Object.values(monthlyTrend).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          })
        };
      }).catch(function(error) {
        console.error('Analytics aggregation failed:', error);
        throw error;
      });
    };
  }]);
})();