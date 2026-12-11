(function() {
  'use strict';
  angular.module('creditCard.management')
    .factory('CardComparisonFactory', [function() {
      return {
        compareCards: function(cards) {
          return cards.map(function(card) {
            return {
              cardId: card.cardId,
              cardNumber: card.cardNumber,
              cardType: card.cardType,
              creditLimit: card.creditLimit,
              availableCredit: card.availableCredit,
              outstandingBalance: card.outstandingBalance,
              utilizationRate: ((card.outstandingBalance / card.creditLimit) * 100).toFixed(2)
            };
          });
        }
      };
    }]);
})();