(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['TransactionApiFactory', 'CategorizationService', '$q', function(TransactionApiFactory, CategorizationService, $q) {
      this.getCategorySpending = function() {
        return TransactionApiFactory.fetchTransactions().then(function(transactions) {
          const categorizedTransactions = CategorizationService.categorize(transactions);
          const categoryTotals = {};
          categorizedTransactions.forEach(function(t) {
            if (!categoryTotals[t.category]) {
              categoryTotals[t.category] = { totalSpend: 0, transactionCount: 0 };
            }
            categoryTotals[t.category].totalSpend += t.amount;
            categoryTotals[t.category].transactionCount++;
          });
          const totalSpend = Object.values(categoryTotals).reduce(function(sum, cat) { return sum + cat.totalSpend; }, 0);
          return Object.keys(categoryTotals).map(function(category) {
            return {
              category: category,
              totalSpend: categoryTotals[category].totalSpend,
              transactionCount: categoryTotals[category].transactionCount,
              percentage: totalSpend > 0 ? (categoryTotals[category].totalSpend / totalSpend * 100).toFixed(2) : 0
            };
          });
        });
      };
      this.getTransactionsByCategory = function(category) {
        return TransactionApiFactory.fetchTransactions().then(function(transactions) {
          return transactions.filter(function(t) { return t.category === category; });
        });
      };
    }]);
})();