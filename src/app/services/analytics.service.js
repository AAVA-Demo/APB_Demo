(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', ['TransactionDataFactory', 'CategorizationService', '$q', function(TransactionDataFactory, CategorizationService, $q) {
    this.getSpendingAnalytics = function() {
      return TransactionDataFactory.fetchTransactions().then(transactions => {
        const categorized = CategorizationService.categorizeTransactions(transactions);
        const categoryMap = {};
        const monthMap = {};
        categorized.forEach(txn => {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = { category: txn.category, totalSpend: 0, transactionCount: 0 };
          }
          categoryMap[txn.category].totalSpend += txn.amount;
          categoryMap[txn.category].transactionCount++;
          const monthKey = new Date(txn.date).toISOString().substring(0, 7);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0 };
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        return {
          categorySpending: Object.values(categoryMap),
          monthlyTrend: Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month))
        };
      });
    };
  }]);
})();