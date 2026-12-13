(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
      var apiBase = '/api/creditcards';
      var mockCards = [
        {cardId: 'card-001', cardNumber: '****1234', cardType: 'Visa', cardName: 'Visa Platinum', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, isActive: true, expiryDate: '12/25'},
        {cardId: 'card-002', cardNumber: '****5678', cardType: 'MasterCard', cardName: 'MC Gold', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 4200, isActive: true, expiryDate: '06/26'},
        {cardId: 'card-003', cardNumber: '****9012', cardType: 'Amex', cardName: 'Amex Blue', creditLimit: 40000, currentBalance: 12000, availableCredit: 28000, outstandingAmount: 12000, monthlySpend: 6300, isActive: true, expiryDate: '03/27'}
      ];
      return {
        fetchAllCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 500);
          return deferred.promise;
        },
        fetchCardsBatch: function(cardIds) {
          var deferred = $q.defer();
          setTimeout(function() {
            var filtered = mockCards.filter(function(card) {
              return cardIds.indexOf(card.cardId) !== -1;
            });
            deferred.resolve(angular.copy(filtered));
          }, 600);
          return deferred.promise;
        },
        fetchCardById: function(cardId) {
          var deferred = $q.defer();
          setTimeout(function() {
            var card = mockCards.find(function(c) { return c.cardId === cardId; });
            if (card) {
              deferred.resolve(angular.copy(card));
            } else {
              deferred.reject('Card not found');
            }
          }, 400);
          return deferred.promise;
        }
      };
    }]);
})();