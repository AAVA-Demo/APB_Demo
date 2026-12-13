(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CreditCardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getCardsByIds = function(cardIds) {
        var ids = cardIds.join(',');
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '?ids=' + ids)
          .then(function(response) {
            return response.data || mockCards();
          })
          .catch(function() {
            return mockCards();
          });
      };
      function mockCards() {
        return [
          {cardId: 'c1', userId: 'u1', cardNumber: '****1234', cardType: 'Visa', issuer: 'Chase', expiryDate: new Date('2026-12-31'), creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, outstandingAmount: 2500, lastTransactionDate: new Date(), status: 'Active'},
          {cardId: 'c2', userId: 'u1', cardNumber: '****5678', cardType: 'MasterCard', issuer: 'Citi', expiryDate: new Date('2027-06-30'), creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, lastTransactionDate: new Date(), status: 'Active'},
          {cardId: 'c3', userId: 'u1', cardNumber: '****9012', cardType: 'Amex', issuer: 'American Express', expiryDate: new Date('2025-09-30'), creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, outstandingAmount: 8000, lastTransactionDate: new Date(), status: 'Active'},
          {cardId: 'c4', userId: 'u1', cardNumber: '****3456', cardType: 'Visa', issuer: 'Bank of America', expiryDate: new Date('2026-03-31'), creditLimit: 12000, currentBalance: 3000, availableCredit: 9000, outstandingAmount: 3000, lastTransactionDate: new Date(), status: 'Active'},
          {cardId: 'c5', userId: 'u1', cardNumber: '****7890', cardType: 'Discover', issuer: 'Discover', expiryDate: new Date('2028-01-31'), creditLimit: 8000, currentBalance: 1500, availableCredit: 6500, outstandingAmount: 1500, lastTransactionDate: new Date(), status: 'Active'}
        ];
      }
    }]);
})();