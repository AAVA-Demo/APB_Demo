(function() {
  'use strict';
  angular.module('app.cardManagement')
    .service('CardTrackingService', ['$q', 'CardService', 'TransactionService', function($q, CardService, TransactionService) {
      this.enrichCardsWithMetrics = function(cards) {
        const promises = cards.map(function(card) {
          return TransactionService.getCardSpend(card.cardId)
            .then(function(spendData) {
              card.monthlySpend = spendData.monthlySpend || 0;
              card.totalTransactions = spendData.totalTransactions || 0;
              card.utilizationPercent = card.creditLimit > 0 ? ((card.creditLimit - card.availableCredit) / card.creditLimit * 100).toFixed(2) : 0;
              return card;
            })
            .catch(function() {
              card.monthlySpend = 0;
              card.totalTransactions = 0;
              card.utilizationPercent = 0;
              return card;
            });
        });
        return $q.all(promises);
      };
      this.calculateUtilization = function(card) {
        if (card.creditLimit > 0) {
          return ((card.creditLimit - card.availableCredit) / card.creditLimit * 100).toFixed(2);
        }
        return 0;
      };
      this.calculateSpendToLimitRatio = function(card) {
        if (card.creditLimit > 0) {
          return (card.monthlySpend / card.creditLimit * 100).toFixed(2);
        }
        return 0;
      };
    }]);
})();