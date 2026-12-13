(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      factory.getCards = function() {
        var deferred = $q.defer();
        $http.get(API_ENDPOINTS.cards)
          .then(function(response) {
            deferred.resolve(response.data);
          }, function(error) {
            var mockData = [
              { cardId: 'C001', cardNumber: '**** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000 },
              { cardId: 'C002', cardNumber: '**** 5678', cardType: 'MasterCard', creditLimit: 100000, availableCredit: 80000, outstandingBalance: 20000 },
              { cardId: 'C003', cardNumber: '**** 9012', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000 }
            ];
            deferred.resolve(mockData);
          });
        return deferred.promise;
      };
      return factory;
    }]);
})();