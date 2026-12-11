(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var factory = {};
      var mockCards = [
        {cardId: 'C001', cardNumber: '****1234', balance: 2500, creditLimit: 10000, availableCredit: 7500, cardType: 'Visa', bankName: 'Chase', isActive: true},
        {cardId: 'C002', cardNumber: '****5678', balance: 1200, creditLimit: 5000, availableCredit: 3800, cardType: 'Mastercard', bankName: 'Citi', isActive: true},
        {cardId: 'C003', cardNumber: '****9012', balance: 800, creditLimit: 3000, availableCredit: 2200, cardType: 'Amex', bankName: 'Amex', isActive: true}
      ];
      factory.fetchAllCards = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockCards));
        }, 300);
        return deferred.promise;
      };
      return factory;
    }]);
})();