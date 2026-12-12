(function() {
  'use strict';
  angular.module('creditCardApp').service('MultiCardService', ['CardDataFactory', '$q', function(CardDataFactory, $q) {
    this.getAllCards = function() {
      return CardDataFactory.query().$promise.catch(() => [
        {cardId: 'c1', cardNumber: '****1234', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 1500},
        {cardId: 'c2', cardNumber: '****5678', cardType: 'Mastercard', creditLimit: 30000, currentBalance: 10000, availableCredit: 20000, monthlySpend: 2300}
      ]);
    };
    this.compareCards = function(cards) {
      return {
        cards: cards,
        metrics: {
          totalLimit: cards.reduce((sum, c) => sum + c.creditLimit, 0),
          totalSpend: cards.reduce((sum, c) => sum + c.monthlySpend, 0),
          totalAvailable: cards.reduce((sum, c) => sum + c.availableCredit, 0)
        }
      };
    };
  }]);
})();