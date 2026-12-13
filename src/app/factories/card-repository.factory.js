(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardRepositoryFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var factory = {};
    factory.fetchUserCards = function(userId) {
      return $http.get('/api/users/' + userId + '/cards').then(function(response) {
        return response.data;
      }).catch(function() {
        return factory.getMockCards();
      });
    };
    factory.getMockCards = function() {
      return [
        { cardId: 'C001', userId: 'user123', cardNumber: '**** 1234', cardType: 'Visa', bankName: 'Chase', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, monthlySpend: 1200, isActive: true },
        { cardId: 'C002', userId: 'user123', cardNumber: '**** 5678', cardType: 'Mastercard', bankName: 'Citi', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, monthlySpend: 2300, isActive: true },
        { cardId: 'C003', userId: 'user123', cardNumber: '**** 9012', cardType: 'Amex', bankName: 'American Express', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, monthlySpend: 3500, isActive: true }
      ];
    };
    return factory;
  }]);
})();