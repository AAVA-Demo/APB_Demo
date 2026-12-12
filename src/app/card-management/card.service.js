(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardService', ['$q', 'ApiService', function($q, ApiService) {
      var cachedCards = null;
      this.getAllCards = function() {
        if (cachedCards) {
          return $q.resolve(cachedCards);
        }
        return ApiService.get('/cards')
          .then(function(cards) {
            cachedCards = cards;
            return cards;
          })
          .catch(function() {
            var mockCards = [
              {
                cardId: 'card-001',
                cardNumber: '**** **** **** 1234',
                cardType: 'Visa',
                bankName: 'Chase Bank',
                creditLimit: 15000,
                availableCredit: 10500,
                outstandingBalance: 4500,
                monthlySpend: 3200
              },
              {
                cardId: 'card-002',
                cardNumber: '**** **** **** 5678',
                cardType: 'MasterCard',
                bankName: 'Citi Bank',
                creditLimit: 20000,
                availableCredit: 15000,
                outstandingBalance: 5000,
                monthlySpend: 4100
              },
              {
                cardId: 'card-003',
                cardNumber: '**** **** **** 9012',
                cardType: 'Amex',
                bankName: 'American Express',
                creditLimit: 25000,
                availableCredit: 18000,
                outstandingBalance: 7000,
                monthlySpend: 5150.75
              }
            ];
            cachedCards = mockCards;
            return mockCards;
          });
      };
      this.getCardById = function(cardId) {
        return this.getAllCards()
          .then(function(cards) {
            var card = cards.find(function(c) { return c.cardId === cardId; });
            if (card) {
              return card;
            }
            return $q.reject('Card not found');
          });
      };
      this.invalidateCache = function() {
        cachedCards = null;
      };
    }]);
})();