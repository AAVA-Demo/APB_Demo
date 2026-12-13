(function() {
  'use strict';
  angular.module('creditCard.services')
    .service('CardDetailsService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
      const cache = {};
      this.getCardDetails = function(cardId) {
        if (cache[cardId]) {
          return $q.resolve(cache[cardId]);
        }
        return CreditCardDataFactory.fetchCardById(cardId).then(card => {
          cache[cardId] = card;
          return card;
        });
      };
    }]);
})();