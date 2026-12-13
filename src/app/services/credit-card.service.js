(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', '$cacheFactory', 'AuthService', function($http, $q, $cacheFactory, AuthService) {
    var self = this;
    var cache = $cacheFactory('cardCache');
    var mockCards = [
      {cardId: 'card1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, status: 'Active', expiryDate: '12/2026', issuerBank: 'Chase', monthlySpend: 1200},
      {cardId: 'card2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, status: 'Active', expiryDate: '06/2027', issuerBank: 'Citi', monthlySpend: 2300},
      {cardId: 'card3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, status: 'Active', expiryDate: '03/2028', issuerBank: 'Amex', monthlySpend: 3500}
    ];
    self.getAll = function() {
      var cached = cache.get('allCards');
      if (cached) {
        return $q.resolve(cached);
      }
      return $q(function(resolve) {
        setTimeout(function() {
          cache.put('allCards', mockCards);
          resolve(mockCards);
        }, 300);
      });
    };
    self.getAllCardSummaries = function() {
      return self.getAll().then(function(cards) {
        return cards.map(function(c) {
          return {
            cardId: c.cardId,
            currentBalance: c.currentBalance,
            creditLimit: c.creditLimit,
            availableCredit: c.availableCredit,
            monthlySpend: c.monthlySpend
          };
        });
      });
    };
    self.getCardById = function(cardId) {
      return self.getAll().then(function(cards) {
        return cards.find(function(c) { return c.cardId === cardId; });
      });
    };
  }]);
})();