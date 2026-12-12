(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('CreditCardDataFactory', ['$resource', '$q', 'API_ENDPOINTS', function($resource, $q, API_ENDPOINTS) {
      var CardResource = $resource(API_ENDPOINTS.BASE_URL + API_ENDPOINTS.CARDS + '/:cardId', {cardId: '@cardId'});
      var factory = {};
      factory.getAllCards = function() {
        var deferred = $q.defer();
        CardResource.query().$promise
          .then(function(cards) {
            deferred.resolve(cards);
          })
          .catch(function(error) {
            var mockCards = [
              {cardId: '1', cardNumber: '4111111111111111', cardType: 'Visa', creditLimit: 10000, availableBalance: 7000, outstandingBalance: 3000, status: 'Active'},
              {cardId: '2', cardNumber: '5500000000000004', cardType: 'MasterCard', creditLimit: 15000, availableBalance: 12000, outstandingBalance: 3000, status: 'Active'},
              {cardId: '3', cardNumber: '340000000000009', cardType: 'Amex', creditLimit: 20000, availableBalance: 18000, outstandingBalance: 2000, status: 'Active'}
            ];
            deferred.resolve(mockCards);
          });
        return deferred.promise;
      };
      return CardResource;
    }]);
})();