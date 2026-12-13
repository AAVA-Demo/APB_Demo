(function() {
  'use strict';
  angular.module('creditCardApp.cards').service('CardDetailsService', ['CreditCardDataFactory', '$q', function(CreditCardDataFactory, $q) {
    let cachedCards = null;
    this.getAllCards = function() {
      if (cachedCards) {
        return $q.resolve(cachedCards);
      }
      return CreditCardDataFactory.fetchCards().then(function(response) {
        cachedCards = response.data;
        return cachedCards;
      });
    };
    this.getCardDetails = function(cardId) {
      return CreditCardDataFactory.fetchCardDetails(cardId).then(function(response) {
        return response.data;
      });
    };
    this.invalidateCache = function() {
      cachedCards = null;
    };
  }]);
})();