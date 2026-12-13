(function() {
  'use strict';
  angular.module('creditCardApp').service('SpendingAnalyticsService', ['TransactionDataService', 'TransactionCategorizationService', '$q', function(TransactionDataService, TransactionCategorizationService, $q) {
    this.getAnalytics = function() {
      return TransactionDataService.fetchTransactions().then(function(transactions) {
        const categoryWiseSpend = {};
        const monthlyTrend = {};
        const cardWiseSpend = {};
        transactions.forEach(function(txn) {
          const category = TransactionCategorizationService.categorize(txn);
          categoryWiseSpend[category] = (categoryWiseSpend[category] || 0) + txn.amount;
          const monthKey = txn.date.toLocaleString('default', { month: 'short', year: 'numeric' });
          monthlyTrend[monthKey] = (monthlyTrend[monthKey] || 0) + txn.amount;
          cardWiseSpend[txn.cardId] = (cardWiseSpend[txn.cardId] || 0) + txn.amount;
        });
        const monthlyTrendArray = Object.keys(monthlyTrend).map(function(month) {
          return { month: month, amount: monthlyTrend[month] };
        });
        return {
          categoryWiseSpend: categoryWiseSpend,
          monthlyTrend: monthlyTrendArray,
          cardWiseSpend: cardWiseSpend
        };
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
})();