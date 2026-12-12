(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardManagementService', ['$q', 'CreditCardService', 'TransactionService', 'CardStorageService', function($q, CreditCardService, TransactionService, CardStorageService) {
      this.getAllCards = function() {
        var stored = CardStorageService.getCards();
        if (stored && stored.length > 0) {
          return $q.resolve(stored);
        }
        return CreditCardService.fetchCards().then(function(cards) {
          var spendingPromises = cards.map(function(card) {
            return TransactionService.getCardSpending(card.cardId).then(function(spending) {
              card.monthlySpend = spending.monthlySpend;
              card.yearlySpend = spending.yearlySpend;
              card.transactionCount = spending.transactionCount;
              return card;
            }).catch(function() {
              card.monthlySpend = 0;
              card.yearlySpend = 0;
              card.transactionCount = 0;
              return card;
            });
          });
          return $q.all(spendingPromises).then(function(enrichedCards) {
            CardStorageService.saveCards(enrichedCards);
            return enrichedCards;
          });
        });
      };
    }]);
})();