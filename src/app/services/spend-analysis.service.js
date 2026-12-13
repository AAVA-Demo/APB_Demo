(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', ['$q', 'TransactionService', function($q, TransactionService) {
      this.getCardSpendAnalysis = function(cardId) {
        return TransactionService.getTransactionsByCard(cardId)
          .then(function(transactions) {
            const totalSpend = transactions.reduce(function(sum, t) { return sum + (t.amount || 0); }, 0);
            const categoryBreakdown = {};
            transactions.forEach(function(t) {
              const cat = t.category || 'Miscellaneous';
              categoryBreakdown[cat] = (categoryBreakdown[cat] || 0) + t.amount;
            });
            const monthlyTrend = [];
            const monthMap = {};
            transactions.forEach(function(t) {
              const month = new Date(t.date).toISOString().slice(0, 7);
              monthMap[month] = (monthMap[month] || 0) + t.amount;
            });
            Object.keys(monthMap).sort().forEach(function(m) {
              monthlyTrend.push({ month: m, amount: monthMap[m] });
            });
            return {
              cardId: cardId,
              totalSpend: totalSpend,
              transactionCount: transactions.length,
              categoryBreakdown: categoryBreakdown,
              monthlySpendTrend: monthlyTrend
            };
          })
          .catch(function(error) {
            console.error('Error analyzing card spend:', error);
            return $q.reject(error);
          });
      };
    }]);
})();