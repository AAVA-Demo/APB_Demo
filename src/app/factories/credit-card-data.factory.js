(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    var factory = {};
    factory.getAllCards = function() {
      return $http.get('/api/cards').then(function(response) {
        return response.data;
      }).catch(function() {
        return factory.getMockCards();
      });
    };
    factory.getMockCards = function() {
      return [
        { cardId: 'C001', userId: 'user123', cardNumber: '**** 1234', cardType: 'Visa', bankName: 'Chase', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, isActive: true },
        { cardId: 'C002', userId: 'user123', cardNumber: '**** 5678', cardType: 'Mastercard', bankName: 'Citi', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, monthlySpend: 2300, isActive: true },
        { cardId: 'C003', userId: 'user123', cardNumber: '**** 9012', cardType: 'Amex', bankName: 'American Express', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, outstandingAmount: 8000, monthlySpend: 3500, isActive: true }
      ];
    };
    return factory;
  }]);
})();