(function() {
  'use strict';
  angular.module('creditCardApp').service('creditCardService', ['$http', '$q', function($http, $q) {
    var self = this;
    var mockCards = [
      { cardId: 'card001', userId: 'user123', cardType: 'Visa', issuer: 'Chase Bank', lastFourDigits: '4532', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, status: 'Active' },
      { cardId: 'card002', userId: 'user123', cardType: 'MasterCard', issuer: 'Citi Bank', lastFourDigits: '8765', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, status: 'Active' },
      { cardId: 'card003', userId: 'user123', cardType: 'Amex', issuer: 'American Express', lastFourDigits: '1234', creditLimit: 15000, availableCredit: 11500, outstandingAmount: 3500, status: 'Active' }
    ];
    self.getUserCards = function(userId) {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(angular.copy(mockCards));
      }, 300);
      return deferred.promise;
    };
    self.getCardById = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        var card = mockCards.find(function(c) { return c.cardId === cardId; });
        if (card) {
          deferred.resolve(angular.copy(card));
        } else {
          deferred.reject('Card not found');
        }
      }, 300);
      return deferred.promise;
    };
  }]);
  creditCardService.$inject = ['$http', '$q'];
})();