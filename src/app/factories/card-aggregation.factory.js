(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardAggregationFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      factory.getCards = function() {
        var deferred = $q.defer();
        $http.get(API_ENDPOINTS.cardsAggregated)
          .then(function(response) {
            deferred.resolve(response.data);
          }, function(error) {
            var mockData = [
              { cardId: 'C001', cardNumber: '**** 1234', cardType: 'Visa', cardName: 'Platinum Rewards', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, monthlySpend: 8000, status: 'Active' },
              { cardId: 'C002', cardNumber: '**** 5678', cardType: 'MasterCard', cardName: 'Gold Cashback', creditLimit: 100000, availableCredit: 80000, outstandingBalance: 20000, monthlySpend: 12000, status: 'Active' },
              { cardId: 'C003', cardNumber: '**** 9012', cardType: 'Amex', cardName: 'Business Elite', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, monthlySpend: 10000, status: 'Active' },
              { cardId: 'C004', cardNumber: '**** 3456', cardType: 'Visa', cardName: 'Travel Plus', creditLimit: 60000, availableCredit: 50000, outstandingBalance: 10000, monthlySpend: 6000, status: 'Active' },
              { cardId: 'C005', cardNumber: '**** 7890', cardType: 'MasterCard', cardName: 'Student Card', creditLimit: 30000, availableCredit: 25000, outstandingBalance: 5000, monthlySpend: 4000, status: 'Active' }
            ];
            deferred.resolve(mockData);
          });
        return deferred.promise;
      };
      return factory;
    }]);
})();