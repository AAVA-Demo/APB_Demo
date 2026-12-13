(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
      var mockCards = [
        { cardId: 'CC001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, status: 'Active', expiryDate: new Date('2026-12-31'), cardholderName: 'John Doe' },
        { cardId: 'CC002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardLimit: 100000, availableCredit: 80000, outstandingBalance: 20000, status: 'Active', expiryDate: new Date('2027-06-30'), cardholderName: 'John Doe' },
        { cardId: 'CC003', cardNumber: '**** **** **** 9012', cardType: 'Visa', cardLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, status: 'Active', expiryDate: new Date('2026-09-30'), cardholderName: 'John Doe' },
        { cardId: 'CC004', cardNumber: '**** **** **** 3456', cardType: 'Amex', cardLimit: 200000, availableCredit: 150000, outstandingBalance: 50000, status: 'Active', expiryDate: new Date('2028-03-31'), cardholderName: 'John Doe' },
        { cardId: 'CC005', cardNumber: '**** **** **** 7890', cardType: 'Visa', cardLimit: 30000, availableCredit: 25000, outstandingBalance: 5000, status: 'Blocked', expiryDate: new Date('2025-12-31'), cardholderName: 'John Doe' }
      ];
      return {
        fetchAllCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        },
        fetchCardSummary: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            var totalLimit = mockCards.reduce(function(sum, card) { return sum + card.cardLimit; }, 0);
            var totalOutstanding = mockCards.reduce(function(sum, card) { return sum + card.outstandingBalance; }, 0);
            var totalAvailable = mockCards.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
            deferred.resolve({
              totalCards: mockCards.length,
              totalLimit: totalLimit,
              totalOutstanding: totalOutstanding,
              totalAvailable: totalAvailable
            });
          }, 300);
          return deferred.promise;
        },
        fetchCardById: function(cardId) {
          var deferred = $q.defer();
          setTimeout(function() {
            var card = mockCards.find(function(c) { return c.cardId === cardId; });
            deferred.resolve(angular.copy(card));
          }, 200);
          return deferred.promise;
        }
      };
    }]);
})();