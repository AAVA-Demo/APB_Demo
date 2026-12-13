(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CreditCardService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      this.getAllCards = function() {
        return ApiFactory.get('/api/cards').then(function(response) {
          return response.data.map(card => {
            card.availableCredit = card.totalCreditLimit - card.outstandingAmount;
            return card;
          });
        });
      };
      this.getCardById = function(cardId) {
        return this.getAllCards().then(function(cards) {
          return cards.find(card => card.cardId === cardId);
        });
      };
    }]);
})();