(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
      var mockCards = [
        {cardId: 'C001', cardNumber: '****1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500},
        {cardId: 'C002', cardNumber: '****5678', cardType: 'MasterCard', creditLimit: 75000, availableCredit: 50000, outstandingAmount: 25000, monthlySpend: 12000},
        {cardId: 'C003', cardNumber: '****9012', cardType: 'Amex', creditLimit: 100000, availableCredit: 70000, outstandingAmount: 30000, monthlySpend: 15500}
      ];
      return {
        fetchAllCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();