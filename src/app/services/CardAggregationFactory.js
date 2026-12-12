(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardAggregationFactory', ['$q', 'CreditCardDataService', function($q, CreditCardDataService) {
    return {
      getAllCards: function() {
        return CreditCardDataService.getAllCards().then(function(cards) {
          return cards.map(function(card) {
            card.utilizationPercent = card.creditLimit > 0 ? ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2) : 0;
            return card;
          });
        });
      },
      getCardById: function(cardId) {
        return CreditCardDataService.getCardById(cardId).then(function(card) {
          card.utilizationPercent = card.creditLimit > 0 ? ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2) : 0;
          return card;
        });
      }
    };
  }]);
})();