(function() {
  'use strict';
  angular.module('cardsModule')
    .service('multiCardService', ['$q', 'authService', 'cardRepositoryFactory', function($q, authService, cardRepositoryFactory) {
      var vm = this;
      var cardCache = null;
      var cardMap = new Map();
      vm.getUserCards = function() {
        if (cardCache) {
          return $q.resolve(cardCache);
        }
        var userId = authService.getUserId();
        return cardRepositoryFactory.fetchCardsByUserId(userId)
          .then(function(cards) {
            cardCache = new UserCardCollection(cards);
            cards.forEach(function(card) {
              cardMap.set(card.cardId, card);
            });
            return cardCache;
          });
      };
      vm.selectCard = function(cardId) {
        return cardMap.get(cardId) || null;
      };
      vm.clearCache = function() {
        cardCache = null;
        cardMap.clear();
      };
    }]);
})();