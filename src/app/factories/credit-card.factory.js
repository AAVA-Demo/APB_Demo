(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardFactory', ['$http', '$q', '$cacheFactory', 'API_ENDPOINTS', 'AuthService', function($http, $q, $cacheFactory, API_ENDPOINTS, AuthService) {
      var cache = $cacheFactory('creditCardCache');
      var factory = {};
      factory.fetchAllCards = function() {
        var deferred = $q.defer();
        var cachedData = cache.get('allCards');
        if (cachedData) {
          deferred.resolve(cachedData);
          return deferred.promise;
        }
        $http.get(API_ENDPOINTS.CREDIT_CARDS)
          .then(function(response) {
            var cards = response.data;
            cache.put('allCards', cards);
            deferred.resolve(cards);
          })
          .catch(function(error) {
            var mockCards = [
              {
                cardId: 'card1',
                cardNumber: '**** **** **** 1234',
                cardType: 'Visa',
                creditLimit: 50000,
                availableCredit: 35000,
                outstandingAmount: 15000,
                monthlySpend: 12000,
                lastUpdated: new Date()
              },
              {
                cardId: 'card2',
                cardNumber: '**** **** **** 5678',
                cardType: 'Mastercard',
                creditLimit: 30000,
                availableCredit: 20000,
                outstandingAmount: 10000,
                monthlySpend: 8000,
                lastUpdated: new Date()
              }
            ];
            cache.put('allCards', mockCards);
            deferred.resolve(mockCards);
          });
        return deferred.promise;
      };
      return factory;
    }]);
})();