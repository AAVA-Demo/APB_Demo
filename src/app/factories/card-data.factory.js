(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('CardDataFactory', ['$http', 'API_ENDPOINTS', '$q', function($http, API_ENDPOINTS, $q) {
      var mockCards = [
        {cardId: 'c1', maskedCardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, monthlySpend: 2750, isActive: true},
        {cardId: 'c2', maskedCardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 75000, availableCredit: 50000, outstandingBalance: 25000, monthlySpend: 3650, isActive: true},
        {cardId: 'c3', maskedCardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 100000, availableCredit: 80000, outstandingBalance: 20000, monthlySpend: 2450, isActive: true},
        {cardId: 'c4', maskedCardNumber: '**** **** **** 3456', cardType: 'Visa', creditLimit: 60000, availableCredit: 45000, outstandingBalance: 15000, monthlySpend: 1800, isActive: true}
      ];
      return {
        fetchCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(mockCards);
          }, 250);
          return deferred.promise;
        }
      };
    }]);
})();