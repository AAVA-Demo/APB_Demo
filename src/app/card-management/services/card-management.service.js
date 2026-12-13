(function() {
  'use strict';
  angular.module('creditCard.management')
    .factory('CardManagementService', ['$rootScope', '$q', function($rootScope, $q) {
      let cards = [];
      let activeCard = null;
      return {
        setCards: function(cardList) {
          cards = cardList;
          if (cards.length > 0 && !activeCard) {
            activeCard = cards[0];
          }
        },
        getCards: function() {
          return cards;
        },
        setActiveCard: function(cardId) {
          const card = cards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            activeCard = card;
            $rootScope.$broadcast('activeCardChanged', activeCard);
          }
        },
        getActiveCard: function() {
          return activeCard;
        }
      };
    }]);
})();