(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('CreditCardDataFactory', ['$http', 'API_ENDPOINTS', '$q', function($http, API_ENDPOINTS, $q) {
      var mockCards = [
        {cardId: 'c1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000},
        {cardId: 'c2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 75000, availableCredit: 50000, outstandingBalance: 25000},
        {cardId: 'c3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 100000, availableCredit: 80000, outstandingBalance: 20000}
      ];
      return {
        getAllCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(mockCards);
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();