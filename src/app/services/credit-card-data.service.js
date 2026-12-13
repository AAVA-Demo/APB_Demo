(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var self = this;
      var cache = $cacheFactory('cardCache');
      var mockCards = [
        { cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 10000, outstandingAmount: 2500, monthlySpend: 1800, issuer: 'Chase Bank' },
        { cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 15000, outstandingAmount: 4200, monthlySpend: 2300, issuer: 'Citi Bank' },
        { cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 8000, outstandingAmount: 1500, monthlySpend: 980, issuer: 'American Express' }
      ];
      self.fetchCards = function(linkedCards) {
        var cached = cache.get('allCards');
        if (cached) return $q.resolve(cached);
        return $q(function(resolve) {
          setTimeout(function() {
            var cards = mockCards.map(function(c) {
              c.availableCredit = c.creditLimit - c.outstandingAmount;
              return c;
            });
            cache.put('allCards', cards);
            resolve(cards);
          }, 200);
        });
      };
      self.fetchCardById = function(cardId) {
        return $q(function(resolve) {
          setTimeout(function() {
            var card = mockCards.find(function(c) { return c.cardId === cardId; });
            if (card) {
              card.availableCredit = card.creditLimit - card.outstandingAmount;
              resolve(card);
            } else {
              resolve(null);
            }
          }, 150);
        });
      };
    }]);
})();