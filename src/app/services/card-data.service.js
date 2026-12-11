(function() {
  'use strict';
  angular.module('creditCardApp').service('CardDataService', ['$http', '$q', function($http, $q) {
    var self = this;
    var cache = {};
    self.fetchAllCards = function(userId) {
      if (cache[userId]) {
        return $q.resolve(cache[userId]);
      }
      return $http.get('/api/cards/summary?userId=' + userId).then(function(response) {
        cache[userId] = response.data;
        return response.data;
      }).catch(function() {
        var mockData = [
          {cardId: 'card-001', cardNumber: '4111111111111111', last4Digits: '1111', cardType: 'Visa', issuer: 'Chase Bank', cardholderName: 'John Doe', expiryDate: '12/25', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, currentMonthSpend: 1200, status: 'active'},
          {cardId: 'card-002', cardNumber: '5500000000000004', last4Digits: '0004', cardType: 'MasterCard', issuer: 'Citi Bank', cardholderName: 'John Doe', expiryDate: '06/26', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, currentMonthSpend: 1800, status: 'active'},
          {cardId: 'card-003', cardNumber: '340000000000009', last4Digits: '0009', cardType: 'Amex', issuer: 'American Express', cardholderName: 'John Doe', expiryDate: '09/24', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, currentMonthSpend: 2500, status: 'active'}
        ];
        cache[userId] = mockData;
        return mockData;
      });
    };
    self.fetchCards = function(cardIds) {
      return $http.get('/api/cards?ids=' + cardIds.join(',')).then(function(response) {
        return response.data;
      }).catch(function() {
        return [
          {cardId: 'card-001', cardNumber: '4111111111111111', last4Digits: '1111', cardType: 'Visa', issuer: 'Chase Bank', cardholderName: 'John Doe', expiryDate: '12/25', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, status: 'active'},
          {cardId: 'card-002', cardNumber: '5500000000000004', last4Digits: '0004', cardType: 'MasterCard', issuer: 'Citi Bank', cardholderName: 'John Doe', expiryDate: '06/26', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, monthlySpend: 1800, status: 'active'},
          {cardId: 'card-003', cardNumber: '340000000000009', last4Digits: '0009', cardType: 'Amex', issuer: 'American Express', cardholderName: 'John Doe', expiryDate: '09/24', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, monthlySpend: 2500, status: 'active'}
        ];
      });
    };
    self.getCardById = function(cardId) {
      return $http.get('/api/cards/' + cardId).then(function(response) {
        return response.data;
      }).catch(function() {
        var mockCards = {
          'card-001': {cardId: 'card-001', cardNumber: '4111111111111111', last4Digits: '1111', cardType: 'Visa', issuer: 'Chase Bank', cardholderName: 'John Doe', expiryDate: '12/25', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, monthlySpend: 1200, status: 'active'},
          'card-002': {cardId: 'card-002', cardNumber: '5500000000000004', last4Digits: '0004', cardType: 'MasterCard', issuer: 'Citi Bank', cardholderName: 'John Doe', expiryDate: '06/26', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, monthlySpend: 1800, status: 'active'},
          'card-003': {cardId: 'card-003', cardNumber: '340000000000009', last4Digits: '0009', cardType: 'Amex', issuer: 'American Express', cardholderName: 'John Doe', expiryDate: '09/24', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, monthlySpend: 2500, status: 'active'}
        };
        return mockCards[cardId] || {};
      });
    };
  }]);
})();