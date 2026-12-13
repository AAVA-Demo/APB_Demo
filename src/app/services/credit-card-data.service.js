(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var self = this;
    var cache = $cacheFactory('creditCardCache');
    var mockCards = [
      {cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, status: 'Active', cardHolderName: 'John Doe', issuerBank: 'HDFC Bank', expiryDate: '12/25'},
      {cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 100000, currentBalance: 45000, availableCredit: 55000, outstandingAmount: 45000, status: 'Active', cardHolderName: 'John Doe', issuerBank: 'ICICI Bank', expiryDate: '06/26'},
      {cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 200000, currentBalance: 80000, availableCredit: 120000, outstandingAmount: 80000, status: 'Active', cardHolderName: 'John Doe', issuerBank: 'American Express', expiryDate: '03/27'}
    ];
    self.getAllCards = function() {
      var deferred = $q.defer();
      var cachedData = cache.get('allCards');
      if (cachedData) {
        deferred.resolve(cachedData);
      } else {
        setTimeout(function() {
          cache.put('allCards', mockCards);
          deferred.resolve(mockCards);
        }, 300);
      }
      return deferred.promise;
    };
    self.getCardById = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        var card = mockCards.find(function(c) { return c.cardId === cardId; });
        deferred.resolve(card || null);
      }, 200);
      return deferred.promise;
    };
  }]);
})();