(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardManagementService', ['CardApiFactory', '$q', function(CardApiFactory, $q) {
      this.getAllCards = function() {
        const deferred = $q.defer();
        CardApiFactory.fetchCards().then(function(cards) {
          const portfolio = {
            userId: 'USER001',
            cards: cards.map(function(card) {
              card.utilizationPercent = card.creditLimit > 0 ? (card.currentBalance / card.creditLimit * 100).toFixed(2) : 0;
              return card;
            }),
            totalCards: cards.length
          };
          deferred.resolve(portfolio);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      this.getCardDetails = function(cardId) {
        const deferred = $q.defer();
        CardApiFactory.fetchCardById(cardId).then(function(card) {
          if (card) {
            card.utilizationPercent = card.creditLimit > 0 ? (card.currentBalance / card.creditLimit * 100).toFixed(2) : 0;
          }
          deferred.resolve(card);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();