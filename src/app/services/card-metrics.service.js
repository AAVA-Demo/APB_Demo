(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardMetricsService', ['$q', 'transactionService', function($q, transactionService) {
      this.enrichWithMetrics = function(cards) {
        var promises = cards.map(function(card) {
          return transactionService.getCardTransactions(card.cardId).then(function(summary) {
            card.metrics = {
              cardId: card.cardId,
              monthlySpend: summary.monthlySpend || card.currentBalance,
              utilizationRate: ((card.currentBalance / card.creditLimit) * 100).toFixed(2),
              transactionCount: summary.transactionCount || 0,
              lastTransactionDate: summary.lastTransactionDate || new Date(),
              averageTransactionAmount: summary.averageTransactionAmount || 0
            };
            return card;
          });
        });
        return $q.all(promises);
      };
    }]);
})();