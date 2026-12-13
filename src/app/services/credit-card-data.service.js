(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', CreditCardDataService]);
  function CreditCardDataService($http, $q) {
    var service = this;
    var mockCards = [
      {cardId: 'c1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, userId: 'u1'},
      {cardId: 'c2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, monthlySpend: 1800, userId: 'u1'},
      {cardId: 'c3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, monthlySpend: 2500, userId: 'u1'}
    ];
    service.getAllCards = function() {
      return $q(function(resolve, reject) {
        setTimeout(function() {
          resolve(angular.copy(mockCards));
        }, 500);
      });
    };
    service.getCards = function(cardIds) {
      return $q(function(resolve, reject) {
        setTimeout(function() {
          var filtered = mockCards.filter(function(card) {
            return cardIds.indexOf(card.cardId) !== -1;
          });
          resolve(angular.copy(filtered));
        }, 500);
      });
    };
  }
})();