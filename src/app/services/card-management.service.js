(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardManagementService', ['CardDataFactory', '$q', function(CardDataFactory, $q) {
      var self = this;
      self.cardCache = new Map();
      self.selectedCard = null;
      self.getAllCards = function() {
        if (self.cardCache.size > 0) {
          return $q.resolve(Array.from(self.cardCache.values()));
        }
        return CardDataFactory.fetchCards().then(function(cards) {
          cards.forEach(function(card) {
            self.cardCache.set(card.cardId, card);
          });
          return cards;
        });
      };
      self.setSelectedCard = function(cardId) {
        self.selectedCard = self.cardCache.get(cardId) || null;
        return self.selectedCard;
      };
      self.getSelectedCard = function() {
        return self.selectedCard;
      };
      self.getCardSpendAnalysis = function(cardId) {
        var card = self.cardCache.get(cardId);
        if (!card) return $q.reject('Card not found');
        return $q.resolve({
          cardId: card.cardId,
          monthlySpend: card.monthlySpend || 0,
          creditLimit: card.creditLimit,
          availableCredit: card.availableCredit,
          outstandingBalance: card.outstandingBalance
        });
      };
    }]);
})();