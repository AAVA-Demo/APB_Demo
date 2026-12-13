(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('CardService', ['$q', 'CreditCardDataService', 'TransactionDataService', 'AuthService', function($q, CreditCardDataService, TransactionDataService, AuthService) {
      const service = this;

      service.getAllCards = function() {
        return AuthService.validateSession()
          .then(function(session) {
            return CreditCardDataService.fetchCards(session.ownedCardIds);
          })
          .then(function(cards) {
            const spendPromises = cards.map(function(card) {
              return TransactionDataService.getCardSpend(card.cardId)
                .then(function(spendSummary) {
                  card.spendSummary = spendSummary;
                  return card;
                })
                .catch(function() {
                  card.spendSummary = null;
                  return card;
                });
            });
            return $q.all(spendPromises);
          });
      };
    }]);
})();