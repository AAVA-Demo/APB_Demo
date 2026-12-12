(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', 'AuthService', function($http, $q, API_ENDPOINTS, AuthService) {
      const factory = {};
      factory.fetchAllCardSummaries = function() {
        return $http.get(API_ENDPOINTS.cardsSummary, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function() {
          return [
            { cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', expiryDate: '12/25', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, status: 'active', issuer: 'HDFC Bank' },
            { cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', expiryDate: '06/26', creditLimit: 100000, currentBalance: 25000, availableCredit: 75000, outstandingAmount: 25000, monthlySpend: 12000, status: 'active', issuer: 'ICICI Bank' },
            { cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', expiryDate: '03/27', creditLimit: 200000, currentBalance: 50000, availableCredit: 150000, outstandingAmount: 50000, monthlySpend: 18000, status: 'active', issuer: 'American Express' }
          ];
        });
      };
      factory.fetchCardDetails = function(cardIds) {
        const promises = cardIds.map(function(cardId) {
          return $http.get(API_ENDPOINTS.cards + '/' + cardId, {
            headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
          }).then(function(response) {
            return response.data;
          });
        });
        return $q.all(promises).catch(function() {
          return [
            { cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', expiryDate: '12/25', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, status: 'active', issuer: 'HDFC Bank' },
            { cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', expiryDate: '06/26', creditLimit: 100000, currentBalance: 25000, availableCredit: 75000, outstandingAmount: 25000, monthlySpend: 12000, status: 'active', issuer: 'ICICI Bank' },
            { cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', expiryDate: '03/27', creditLimit: 200000, currentBalance: 50000, availableCredit: 150000, outstandingAmount: 50000, monthlySpend: 18000, status: 'active', issuer: 'American Express' }
          ];
        });
      };
      return factory;
    }]);
})();