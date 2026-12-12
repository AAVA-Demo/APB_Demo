(function() {
  'use strict';
  angular.module('transactionModule')
    .factory('transactionAnalyticsFactory', [function() {
      return {
        getMonthlyTrends: function(cardId, transactions) {
          const trends = {};
          transactions.filter(function(txn) {
            return txn.cardId === cardId;
          }).forEach(function(txn) {
            const month = new Date(txn.date).toISOString().substring(0, 7);
            if (!trends[month]) {
              trends[month] = {cardId: cardId, month: month, totalSpend: 0, transactionCount: 0};
            }
            if (txn.transactionType === 'debit') {
              trends[month].totalSpend += txn.amount;
            }
            trends[month].transactionCount++;
          });
          return Object.values(trends).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          });
        }
      };
    }]);
})();