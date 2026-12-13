(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardService', ['CardRepository', '$q', function(CardRepository, $q) {
      var cachedCards = null;
      
      this.getAllCards = function() {
        if (cachedCards) {
          return $q.resolve(cachedCards);
        }
        
        return CardRepository.fetchCards()
          .then(function(cards) {
            cachedCards = cards.map(function(card) {
              return {
                cardId: card.cardId,
                userId: card.userId,
                cardType: card.cardType,
                cardNumber: card.cardNumber,
                creditLimit: card.creditLimit,
                currentBalance: card.currentBalance,
                availableCredit: card.creditLimit - card.currentBalance,
                outstandingAmount: card.outstandingAmount,
                lastUpdated: new Date(card.lastUpdated)
              };
            });
            return cachedCards;
          });
      };
      
      this.getCardById = function(cardId) {
        return CardRepository.fetchCardById(cardId)
          .then(function(card) {
            return {
              cardId: card.cardId,
              userId: card.userId,
              cardType: card.cardType,
              cardNumber: card.cardNumber,
              creditLimit: card.creditLimit,
              currentBalance: card.currentBalance,
              availableCredit: card.creditLimit - card.currentBalance,
              outstandingAmount: card.outstandingAmount,
              lastUpdated: new Date(card.lastUpdated)
            };
          });
      };
      
      this.clearCache = function() {
        cachedCards = null;
      };
    }]);
})();