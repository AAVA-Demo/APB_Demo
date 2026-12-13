(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardStatusService', ['CardService', function(CardService) {
      this.getCardStatus = function(cardId) {
        return CardService.getCardById(cardId)
          .then(function(card) {
            return card.status;
          });
      };
    }]);
})();