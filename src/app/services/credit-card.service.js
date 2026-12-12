(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardService', ['$http', '$q', function($http, $q) {
      var mockCards = [
        {cardId: 'C001', cardNumber: '****1234', cardholderName: 'John Doe', cardType: 'Visa', issuer: 'Chase', creditLimit: 50000, availableCredit: 35000, currentBalance: 15000, status: 'Active', expiryDate: new Date('2026-12-31')},
        {cardId: 'C002', cardNumber: '****5678', cardholderName: 'John Doe', cardType: 'Mastercard', issuer: 'Citi', creditLimit: 30000, availableCredit: 22000, currentBalance: 8000, status: 'Active', expiryDate: new Date('2027-06-30')},
        {cardId: 'C003', cardNumber: '****9012', cardholderName: 'John Doe', cardType: 'Amex', issuer: 'American Express', creditLimit: 40000, availableCredit: 30000, currentBalance: 10000, status: 'Active', expiryDate: new Date('2028-03-31')}
      ];
      return {
        getAllUserCards: function(userId) {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 250);
          return deferred.promise;
        }
      };
    }]);
})();