(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardManagementService', ['CardDataFactory', '$q', CardManagementService]);
  function CardManagementService(CardDataFactory, $q) {
    var service = {
      getAllCards: getAllCards,
      getCardDetails: getCardDetails
    };
    var cachedCards = null;
    return service;
    function getAllCards() {
      if (cachedCards) {
        return $q.resolve(cachedCards);
      }
      return CardDataFactory.fetchCards()
        .then(function(cards) {
          cachedCards = cards;
          return cards;
        });
    }
    function getCardDetails(cardId) {
      return getAllCards()
        .then(function(cards) {
          var card = cards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            return CardDataFactory.fetchCardSpendSummary(cardId)
              .then(function(spendSummary) {
                return angular.extend({}, card, { spendSummary: spendSummary });
              });
          }
          return $q.reject('Card not found');
        });
    }
  }
})();