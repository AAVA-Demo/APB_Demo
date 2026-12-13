(function() {
  'use strict';
  angular.module('creditCardApp').factory('creditCardService', ['$http', '$q', function($http, $q) {
    let cardCache = null;
    const mockCards = [
      {
        cardId: 'card-001',
        userId: 'user-123',
        cardNumber: '**** **** **** 1234',
        cardType: 'Visa',
        cardName: 'Chase Sapphire',
        creditLimit: 10000,
        availableCredit: 7500,
        outstandingAmount: 2500,
        monthlySpend: 1200,
        status: 'Active',
        expiryDate: '12/25',
        cardHolderName: 'John Doe'
      },
      {
        cardId: 'card-002',
        userId: 'user-123',
        cardNumber: '**** **** **** 5678',
        cardType: 'MasterCard',
        cardName: 'Citi Rewards',
        creditLimit: 15000,
        availableCredit: 12000,
        outstandingAmount: 3000,
        monthlySpend: 1800,
        status: 'Active',
        expiryDate: '06/26',
        cardHolderName: 'John Doe'
      },
      {
        cardId: 'card-003',
        userId: 'user-123',
        cardNumber: '**** **** **** 9012',
        cardType: 'Amex',
        cardName: 'Amex Gold',
        creditLimit: 20000,
        availableCredit: 15000,
        outstandingAmount: 5000,
        monthlySpend: 2500,
        status: 'Active',
        expiryDate: '03/27',
        cardHolderName: 'John Doe'
      }
    ];
    return {
      getCardsByUser: function(userId) {
        if (cardCache) {
          return $q.resolve(angular.copy(cardCache));
        }
        return $q.resolve(angular.copy(mockCards)).then(function(cards) {
          cardCache = cards;
          return cards;
        });
      },
      getCardById: function(cardId) {
        return this.getCardsByUser('user-123').then(function(cards) {
          return cards.find(function(c) { return c.cardId === cardId; });
        });
      },
      invalidateCache: function() {
        cardCache = null;
      }
    };
  }]);
})();