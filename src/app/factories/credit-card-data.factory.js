(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['ApiGatewayService', '$q'];
  function CreditCardDataFactory(ApiGatewayService, $q) {
    return {
      getAllCards: function() {
        return ApiGatewayService.get('/cards')
          .then(function(data) {
            return data.map(function(card) {
              return {
                cardId: card.cardId,
                cardNumber: card.cardNumber,
                cardType: card.cardType,
                creditLimit: card.creditLimit || 0,
                availableCredit: card.availableCredit || 0,
                outstandingBalance: card.outstandingBalance || 0
              };
            });
          });
      }
    };
  }
})();