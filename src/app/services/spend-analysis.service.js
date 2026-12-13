(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', ['TransactionApiFactory', '$q', function(TransactionApiFactory, $q) {
      this.getMonthlyTrends = function(cardId) {
        return TransactionApiFactory.fetchTransactions(cardId).then(function(transactions) {
          const monthlyData = {};
          transactions.forEach(function(t) {
            const date = new Date(t.transactionDate);
            const monthKey = date.toLocaleString('default', { month: 'short', year: 'numeric' });
            if (!monthlyData[monthKey]) {
              monthlyData[monthKey] = 0;
            }
            monthlyData[monthKey] += t.amount;
          });
          const trends = Object.keys(monthlyData).map(function(month) {
            return { month: month, spend: monthlyData[month] };
          });
          return {
            cardId: cardId,
            trends: trends
          };
        });
      };
      this.getCardComparison = function() {
        return TransactionApiFactory.fetchTransactions().then(function(transactions) {
          const cardSpend = {};
          transactions.forEach(function(t) {
            if (!cardSpend[t.cardId]) {
              cardSpend[t.cardId] = 0;
            }
            cardSpend[t.cardId] += t.amount;
          });
          return cardSpend;
        });
      };
    }]);
})();