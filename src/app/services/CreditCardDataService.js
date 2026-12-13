(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', function($http, $q) {
      var mockCards = [
        { cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 10000, currentBalance: 3000, availableCredit: 7000, outstandingAmount: 3000, status: 'Active' },
        { cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, status: 'Active' },
        { cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, outstandingAmount: 8000, status: 'Active' },
        { cardId: 'card4', cardNumber: '**** **** **** 3456', cardType: 'Visa', creditLimit: 12000, currentBalance: 2000, availableCredit: 10000, outstandingAmount: 2000, status: 'Active' },
        { cardId: 'card5', cardNumber: '**** **** **** 7890', cardType: 'MasterCard', creditLimit: 8000, currentBalance: 1500, availableCredit: 6500, outstandingAmount: 1500, status: 'Active' }
      ];
      this.getAllCards = function(userId) {
        return $q.resolve(angular.copy(mockCards));
      };
      this.getCardsByIds = function(cardIds) {
        var filtered = mockCards.filter(function(card) {
          return cardIds.indexOf(card.cardId) !== -1;
        });
        return $q.resolve(angular.copy(filtered));
      };
    }]);
})();