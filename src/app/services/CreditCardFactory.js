(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardFactory', ['$http', '$log', '$q', 'AuthService', function($http, $log, $q, AuthService) {
    var mockCards = [
      { cardId: 'c1', userId: 'user123', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardName: 'Visa Platinum', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, status: 'Active', expiryDate: '12/25', lastTransactionDate: new Date(), monthlySpend: 8500 },
      { cardId: 'c2', userId: 'user123', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardName: 'MasterCard Gold', creditLimit: 30000, currentBalance: 8000, availableCredit: 22000, outstandingAmount: 8000, status: 'Active', expiryDate: '06/26', lastTransactionDate: new Date(), monthlySpend: 4200 },
      { cardId: 'c3', userId: 'user123', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardName: 'Amex Blue', creditLimit: 40000, currentBalance: 12000, availableCredit: 28000, outstandingAmount: 12000, status: 'Active', expiryDate: '03/27', lastTransactionDate: new Date(), monthlySpend: 6300 }
    ];
    return {
      fetchCardDetails: function(cardIds) {
        var deferred = $q.defer();
        setTimeout(function() {
          var cards = mockCards.filter(function(c) { return cardIds.indexOf(c.cardId) !== -1; });
          deferred.resolve(cards);
        }, 200);
        return deferred.promise;
      },
      fetchCardData: function(userId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var cards = mockCards.filter(function(c) { return c.userId === userId; });
          deferred.resolve(cards);
        }, 200);
        return deferred.promise;
      }
    };
  }]);
})();