(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['CreditCardApiFactory', 'TransactionApiFactory', '$q', function(CreditCardApiFactory, TransactionApiFactory, $q) {
      this.getAllCards = function() {
        return CreditCardApiFactory.fetchAllCards().then(function(cards) {
          return cards.map(function(card) {
            return {
              cardId: card.cardId,
              cardNumber: card.cardNumber,
              cardType: card.cardType,
              creditLimit: card.creditLimit,
              availableCredit: card.availableCredit,
              outstandingBalance: card.balance,
              monthlySpend: 0
            };
          });
        });
      };
    }]);
})();