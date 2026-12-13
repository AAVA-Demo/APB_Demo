angular.module('creditCardApp')
  .service('AnalyticsService', ['TransactionService', 'CategorizationFactory', '$q', function(TransactionService, CategorizationFactory, $q) {
    this.getSpendingAnalytics = function(dateRange) {
      return TransactionService.getTransactions(dateRange)
        .then(function(transactions) {
          var categoryMap = {};
          var monthMap = {};
          transactions.forEach(function(txn) {
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = { category: txn.category, totalSpend: 0, transactionCount: 0 };
            }
            categoryMap[txn.category].totalSpend += txn.amount;
            categoryMap[txn.category].transactionCount++;
            var month = txn.date.substring(0, 7);
            if (!monthMap[month]) {
              monthMap[month] = { month: month, totalSpend: 0, categoryBreakdown: {} };
            }
            monthMap[month].totalSpend += txn.amount;
            if (!monthMap[month].categoryBreakdown[txn.category]) {
              monthMap[month].categoryBreakdown[txn.category] = 0;
            }
            monthMap[month].categoryBreakdown[txn.category] += txn.amount;
          });
          var totalSpend = Object.values(categoryMap).reduce(function(sum, cat) { return sum + cat.totalSpend; }, 0);
          Object.values(categoryMap).forEach(function(cat) {
            cat.percentage = totalSpend > 0 ? (cat.totalSpend / totalSpend * 100).toFixed(2) : 0;
          });
          return {
            categories: Object.values(categoryMap),
            monthlyTrends: Object.values(monthMap)
          };
        })
        .catch(function(error) {
          console.error('Error calculating analytics:', error);
          return $q.reject(error);
        });
    };
    this.getTransactionsByCategory = function(category, dateRange) {
      return TransactionService.getTransactions(dateRange, category);
    };
  }]);