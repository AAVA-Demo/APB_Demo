(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .factory('CardsService', ['ApiService', '$q', function(ApiService, $q) {
      return {
        getAllCards: function() {
          return ApiService.get('/api/cards').then(function(response) {
            return response.data.map(function(card) {
              return {
                cardId: card.cardId,
                cardNumber: card.cardNumber,
                cardType: card.cardType,
                cardHolderName: card.cardHolderName,
                creditLimit: card.creditLimit,
                availableCredit: card.availableCredit,
                outstandingBalance: card.outstandingBalance,
                status: card.status,
                expiryDate: card.expiryDate,
                issuer: card.issuer
              };
            });
          }).catch(function(error) {
            console.error('Failed to fetch cards:', error);
            return $q.reject(error);
          });
        }
      };
    }]);
})();