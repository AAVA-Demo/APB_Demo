(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      var self = this;
      var mockCards = [
        {cardId: 'card1', cardNumber: '****1234', cardType: 'Visa', issuer: 'Bank A', cardHolderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, currentMonthSpend: 8500, currentBalance: 15000, lastUpdated: new Date()},
        {cardId: 'card2', cardNumber: '****5678', cardType: 'Mastercard', issuer: 'Bank B', cardHolderName: 'John Doe', creditLimit: 30000, availableCredit: 22000, outstandingBalance: 8000, currentMonthSpend: 4200, currentBalance: 8000, lastUpdated: new Date()},
        {cardId: 'card3', cardNumber: '****9012', cardType: 'Amex', issuer: 'Bank C', cardHolderName: 'John Doe', creditLimit: 70000, availableCredit: 55000, outstandingBalance: 15000, currentMonthSpend: 9800, currentBalance: 15000, lastUpdated: new Date()}
      ];
      self.getAllCards = function(userId) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockCards));
        }, 300);
        return deferred.promise;
      };
      self.getCardDetails = function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var card = mockCards.find(function(c) { return c.cardId === cardId; });
          deferred.resolve(angular.copy(card));
        }, 200);
        return deferred.promise;
      };
    }]);
})();