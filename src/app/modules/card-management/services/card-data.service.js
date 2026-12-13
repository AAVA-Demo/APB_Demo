(function() {
  'use strict';
  angular.module('creditCard.management').factory('CardDataService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
    var service = {
      getCards: getCards
    };
    return service;
    function getCards() {
      var mockData = [
        { cardId: 'card-001', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, currentBalance: 3500, expiryDate: '12/25', cardholderName: 'John Doe' },
        { cardId: 'card-002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', issuer: 'Citi', creditLimit: 15000, currentBalance: 8000, expiryDate: '06/26', cardholderName: 'John Doe' },
        { cardId: 'card-003', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 5000, currentBalance: 1200, expiryDate: '03/27', cardholderName: 'John Doe' },
        { cardId: 'card-004', cardNumber: '**** **** **** 3456', cardType: 'Visa', issuer: 'Bank of America', creditLimit: 8000, currentBalance: 2500, expiryDate: '09/25', cardholderName: 'John Doe' },
        { cardId: 'card-005', cardNumber: '**** **** **** 7890', cardType: 'MasterCard', issuer: 'Wells Fargo', creditLimit: 12000, currentBalance: 5000, expiryDate: '11/26', cardholderName: 'John Doe' }
      ];
      return $q.resolve(mockData.map(function(card) {
        card.availableCredit = card.creditLimit - card.currentBalance;
        return card;
      }));
    }
  }]);
})();