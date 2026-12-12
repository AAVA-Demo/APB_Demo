(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardDataService', ['$http', '$q', function($http, $q) {
      var mockCards = [
        {cardId: 'C001', cardNumber: '****1234', cardName: 'Visa Platinum', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, lastUpdated: new Date()},
        {cardId: 'C002', cardNumber: '****5678', cardName: 'Mastercard Gold', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 4200, lastUpdated: new Date()},
        {cardId: 'C003', cardNumber: '****9012', cardName: 'Amex Blue', creditLimit: 40000, availableCredit: 30000, outstandingAmount: 10000, monthlySpend: 5300, lastUpdated: new Date()}
      ];
      return {
        fetchAllCards: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockCards));
          }, 200);
          return deferred.promise;
        }
      };
    }]);
})();