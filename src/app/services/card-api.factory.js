(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardApiFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      const API_BASE = '/api';
      const factory = {};
      factory.fetchCards = function() {
        const deferred = $q.defer();
        $http({
          method: 'GET',
          url: API_BASE + '/cards',
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Error fetching cards:', error);
          deferred.resolve(getMockCardDetails());
        });
        return deferred.promise;
      };
      factory.fetchCardById = function(cardId) {
        const deferred = $q.defer();
        $http({
          method: 'GET',
          url: API_BASE + '/cards/' + cardId,
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Error fetching card details:', error);
          const mockCards = getMockCardDetails();
          const card = mockCards.find(function(c) { return c.cardId === cardId; });
          deferred.resolve(card || mockCards[0]);
        });
        return deferred.promise;
      };
      function getMockCardDetails() {
        return [
          { cardId: 'CC001', cardNumber: '**** 1234', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'HDFC Bank', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 12000, status: 'Active' },
          { cardId: 'CC002', cardNumber: '**** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', issuer: 'ICICI Bank', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, monthlySpend: 6500, status: 'Active' },
          { cardId: 'CC003', cardNumber: '**** 9012', cardHolderName: 'John Doe', cardType: 'Amex', issuer: 'American Express', creditLimit: 70000, currentBalance: 25000, availableCredit: 45000, monthlySpend: 18000, status: 'Active' }
        ];
      }
      return factory;
    }]);
})();