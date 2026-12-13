(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['TransactionService', '$q', function(TransactionService, $q) {
      this.getSpendingAnalytics = function(userId) {
        return TransactionService.getTransactions(userId).then(function(transactions) {
          const categoryMap = {};
          let totalSpend = 0;
          transactions.forEach(function(txn) {
            totalSpend += txn.amount;
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
            }
            categoryMap[txn.category].totalAmount += txn.amount;
            categoryMap[txn.category].transactionCount++;
          });
          const categoryBreakdown = Object.values(categoryMap).map(function(cat) {
            cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
            return cat;
          });
          const topCategory = categoryBreakdown.reduce((max, cat) => cat.totalAmount > max.totalAmount ? cat : max, categoryBreakdown[0] || {});
          return {
            totalSpend: totalSpend,
            categoryBreakdown: categoryBreakdown,
            topCategory: topCategory.category,
            transactionCount: transactions.length
          };
        });
      };
    }]);
})();