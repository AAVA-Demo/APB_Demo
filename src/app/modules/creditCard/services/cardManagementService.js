(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('cardManagementService', ['$q', 'cardDataFactory', 'secureCardStorageFactory', function($q, cardDataFactory, secureCardStorageFactory) {
      this.getAllCards = function() {
        return cardDataFactory.fetchCards()
          .then(function(cards) {
            return secureCardStorageFactory.maskCardNumbers(cards);
          });
      };
      this.getCardDetails = function(cardId) {
        return cardDataFactory.fetchCardById(cardId)
          .then(function(card) {
            return secureCardStorageFactory.maskCardNumbers([card])[0];
          });
      };
    }]);
})();