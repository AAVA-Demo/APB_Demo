(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'CreditCardModel', function($http, $q, CreditCardModel) {
      var factory = {};
      factory.getAllCards = function() {
        var deferred = $q.defer();
        $http.get('/api/creditcards').then(function(response) {
          deferred.resolve(response.data);
        }).catch(function(error) {
          var mockCards = [
            {cardId: 'card-001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 5000, currentBalance: 1200, availableCredit: 3800, outstandingAmount: 1200, monthlySpend: 850, expiryDate: '12/25', status: 'Active'},
            {cardId: 'card-002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 3000, currentBalance: 800, availableCredit: 2200, outstandingAmount: 800, monthlySpend: 450, expiryDate: '06/26', status: 'Active'},
            {cardId: 'card-003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 7000, currentBalance: 2500, availableCredit: 4500, outstandingAmount: 2500, monthlySpend: 1200, expiryDate: '09/27', status: 'Active'}
          ];
          deferred.resolve(mockCards);
        });
        return deferred.promise;
      };
      factory.fetchUserCards = function(userId) {
        var deferred = $q.defer();
        $http.get('/api/users/' + userId + '/creditcards').then(function(response) {
          deferred.resolve(response.data);
        }).catch(function(error) {
          var mockCards = [
            {cardId: 'card-001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 5000, currentBalance: 1200, availableCredit: 3800, outstandingAmount: 1200, monthlySpend: 850, expiryDate: '12/25', status: 'Active'},
            {cardId: 'card-002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 3000, currentBalance: 800, availableCredit: 2200, outstandingAmount: 800, monthlySpend: 450, expiryDate: '06/26', status: 'Active'},
            {cardId: 'card-003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 7000, currentBalance: 2500, availableCredit: 4500, outstandingAmount: 2500, monthlySpend: 1200, expiryDate: '09/27', status: 'Active'},
            {cardId: 'card-004', cardNumber: '**** **** **** 3456', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 4000, currentBalance: 1500, availableCredit: 2500, outstandingAmount: 1500, monthlySpend: 600, expiryDate: '03/26', status: 'Active'},
            {cardId: 'card-005', cardNumber: '**** **** **** 7890', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 6000, currentBalance: 2000, availableCredit: 4000, outstandingAmount: 2000, monthlySpend: 950, expiryDate: '11/27', status: 'Active'}
          ];
          deferred.resolve(mockCards);
        });
        return deferred.promise;
      };
      return factory;
    }]);
})();