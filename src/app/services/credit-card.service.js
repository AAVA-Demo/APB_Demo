(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', 'API_ENDPOINTS', 'AuthService', function($http, $q, API_ENDPOINTS, AuthService) {
      var self = this;
      var cache = null;
      var cacheTimestamp = null;
      var CACHE_DURATION = 300000;
      var mockCards = [
        {cardId: 'C001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, cardStatus: 'Active', expiryDate: '12/25', issuerName: 'Bank A'},
        {cardId: 'C002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 30000, availableCredit: 20000, outstandingBalance: 10000, cardStatus: 'Active', expiryDate: '06/26', issuerName: 'Bank B'},
        {cardId: 'C003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, cardStatus: 'Active', expiryDate: '03/27', issuerName: 'Bank C'}
      ];
      self.getAllCards = function() {
        var deferred = $q.defer();
        var now = Date.now();
        if (cache && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
          deferred.resolve(angular.copy(cache));
        } else {
          setTimeout(function() {
            cache = mockCards;
            cacheTimestamp = now;
            deferred.resolve(angular.copy(mockCards));
          }, 300);
        }
        return deferred.promise;
      };
      self.getCardDetails = function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var card = mockCards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            deferred.resolve(angular.copy(card));
          } else {
            deferred.reject('Card not found');
          }
        }, 200);
        return deferred.promise;
      };
      self.getCardSpendSummary = function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var mockSummary = {
            cardId: cardId,
            monthlySpend: Math.floor(Math.random() * 15000) + 5000,
            totalTransactions: Math.floor(Math.random() * 50) + 10,
            lastTransactionDate: new Date()
          };
          deferred.resolve(mockSummary);
        }, 200);
        return deferred.promise;
      };
    }]);
})();