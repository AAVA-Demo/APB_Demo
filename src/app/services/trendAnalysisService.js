(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TrendAnalysisService', ['$http', '$q', 'TransactionService', function($http, $q, TransactionService) {
      this.getTransactionHistory = function(userId, months) {
        return TransactionService.getTransactions(userId);
      };
      this.getCardSpendSummary = function(cardId) {
        return TransactionService.getTransactions().then(function(transactions) {
          const cardTxns = transactions.filter(t => t.cardId === cardId);
          const monthMap = {};
          cardTxns.forEach(function(txn) {
            const month = txn.date.substring(0, 7);
            if (!monthMap[month]) {
              monthMap[month] = { cardId: cardId, cardName: txn.cardName, month: month, totalSpend: 0, transactionCount: 0, categoryBreakdown: [] };
            }
            monthMap[month].totalSpend += txn.amount;
            monthMap[month].transactionCount++;
          });
          const last12Months = Object.values(monthMap).sort((a, b) => b.month.localeCompare(a.month)).slice(0, 12);
          const currentMonth = last12Months[0] || { totalSpend: 0 };
          const previousMonth = last12Months[1] || { totalSpend: 0 };
          const avgSpend = last12Months.reduce((sum, m) => sum + m.totalSpend, 0) / (last12Months.length || 1);
          const trendDirection = currentMonth.totalSpend > previousMonth.totalSpend ? 'up' : currentMonth.totalSpend < previousMonth.totalSpend ? 'down' : 'stable';
          return {
            cardId: cardId,
            cardName: currentMonth.cardName || '',
            cardType: '',
            currentMonthSpend: currentMonth.totalSpend,
            previousMonthSpend: previousMonth.totalSpend,
            averageMonthlySpend: avgSpend,
            trendDirection: trendDirection,
            last12Months: last12Months
          };
        });
      };
    }]);
})();