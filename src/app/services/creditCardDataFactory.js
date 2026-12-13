(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataFactory', ['$http', '$q', function($http, $q) {
      var mockCards = [
        { cardId: 'card-001', userId: 'user-12345', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase Bank', creditLimit: 10000, availableCredit: 7500, currentBalance: 2500, monthlySpend: 1200, lastUpdated: new Date() },
        { cardId: 'card-002', userId: 'user-12345', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', issuer: 'Citi Bank', creditLimit: 15000, availableCredit: 12000, currentBalance: 3000, monthlySpend: 1800, lastUpdated: new Date() },
        { cardId: 'card-003', userId: 'user-12345', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 20000, availableCredit: 15000, currentBalance: 5000, monthlySpend: 2500, lastUpdated: new Date() }
      ];
      return {
        fetchAllCards: function() {
          return $q.resolve(angular.copy(mockCards));
        },
        fetchCards: function(userId) {
          var userCards = mockCards.filter(function(card) { return card.userId === userId; });
          return $q.resolve(angular.copy(userCards));
        }
      };
    }]);
})();