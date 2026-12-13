(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('CreditCardDataService', ['APIGatewayService', '$q', function(APIGatewayService, $q) {
      this.getAllCards = function() {
        return APIGatewayService.get('/cards')
          .then(function(response) {
            return response.map(function(card) {
              return {
                cardId: card.cardId,
                cardName: card.cardName,
                cardType: card.cardType,
                lastFourDigits: card.cardNumber ? card.cardNumber.slice(-4) : '****',
                creditLimit: card.creditLimit,
                availableCredit: card.availableCredit,
                outstandingAmount: card.outstandingAmount,
                monthlySpend: card.monthlySpend
              };
            });
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();