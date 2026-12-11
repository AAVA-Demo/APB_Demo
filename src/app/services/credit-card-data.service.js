(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataService', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      var mockCards = [
        {cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, utilization: 30, expiryDate: '12/25', isActive: true},
        {cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, utilization: 27, expiryDate: '06/26', isActive: true},
        {cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, utilization: 20, expiryDate: '03/27', isActive: true}
      ];
      return {
        fetchCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve({cards: mockCards, totalCards: mockCards.length});
          }, 300);
          return deferred.promise;
        },
        getCreditSummary: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            var totalLimit = mockCards.reduce(function(sum, c) { return sum + c.creditLimit; }, 0);
            var totalAvailable = mockCards.reduce(function(sum, c) { return sum + c.availableCredit; }, 0);
            var totalOutstanding = mockCards.reduce(function(sum, c) { return sum + c.outstandingAmount; }, 0);
            deferred.resolve({totalCreditLimit: totalLimit, availableCredit: totalAvailable, outstandingAmount: totalOutstanding});
          }, 300);
          return deferred.promise;
        },
        getCardById: function(cardId) {
          var deferred = $q.defer();
          setTimeout(function() {
            var card = mockCards.find(function(c) { return c.cardId === cardId; });
            if (card) {
              deferred.resolve(card);
            } else {
              deferred.reject('Card not found');
            }
          }, 200);
          return deferred.promise;
        }
      };
    }]);
})();