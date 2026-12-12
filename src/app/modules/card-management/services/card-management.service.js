(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardManagementService', ['CardDataFactory', '$q', function(CardDataFactory, $q) {
      var cachedCards = null;
      var selectedCardId = null;
      this.cacheCards = function(cards) {
        cachedCards = cards;
        return this.calculateAggregates(cards);
      };
      this.calculateAggregates = function(cards) {
        if (!cards || !Array.isArray(cards)) {
          return {
            totalCards: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0
          };
        }
        return cards.reduce(function(acc, card) {
          acc.totalCards++;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.totalAvailableCredit += card.availableCredit || 0;
          return acc;
        }, {
          totalCards: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0
        });
      };
      this.setSelectedCard = function(cardId) {
        selectedCardId = cardId;
      };
      this.getSelectedCard = function() {
        return selectedCardId;
      };
      this.getCardDetails = function(cardId) {
        return $q.all({
          card: CardDataFactory.getCardById(cardId),
          spendSummary: CardDataFactory.getCardSpendSummary(cardId)
        })
        .then(function(results) {
          return {
            card: results.card,
            spendSummary: results.spendSummary
          };
        })
        .catch(function(error) {
          console.error('Error getting card details:', error);
          return $q.reject(error);
        });
      };
    }]);
})();