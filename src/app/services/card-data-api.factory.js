(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardDataAPI', ['$http', '$q', function($http, $q) {
    var mockCardDetails = {
      'card1': { cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 5000, currentBalance: 1200, availableCredit: 3800, status: 'Active', expiryDate: '12/25' },
      'card2': { cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', issuer: 'Citi', creditLimit: 8000, currentBalance: 2500, availableCredit: 5500, status: 'Active', expiryDate: '06/26' },
      'card3': { cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 10000, currentBalance: 3000, availableCredit: 7000, status: 'Active', expiryDate: '09/27' }
    };
    return {
      getCardDetails: function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          if (mockCardDetails[cardId]) {
            deferred.resolve(angular.copy(mockCardDetails[cardId]));
          } else {
            deferred.reject({ error: 'Card not found' });
          }
        }, 400);
        return deferred.promise;
      },
      getAllCards: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(Object.values(mockCardDetails).map(function(c) { return angular.copy(c); }));
        }, 500);
        return deferred.promise;
      }
    };
  }]);
})();