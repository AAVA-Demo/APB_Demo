(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', 'API_ENDPOINTS', '$cacheFactory', function($http, $q, API_ENDPOINTS, $cacheFactory) {
      var cache = $cacheFactory('creditCardCache');
      this.getAllCards = function() {
        var cachedData = cache.get('allCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get(API_ENDPOINTS.cards).then(function(response) {
          cache.put('allCards', response.data, {maxAge: 300000});
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      this.getCardDetails = function(cardId) {
        return $http.get(API_ENDPOINTS.cards + '/' + cardId).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      this.getAggregatedKPIs = function() {
        return this.getAllCards().then(function(cards) {
          var totalCreditLimit = 0;
          var totalCurrentBalance = 0;
          var totalAvailableCredit = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit || 0;
            totalCurrentBalance += card.currentBalance || 0;
            totalAvailableCredit += card.availableCredit || 0;
          });
          return {
            totalCreditLimit: totalCreditLimit,
            availableCredit: totalAvailableCredit,
            outstandingAmount: totalCurrentBalance
          };
        });
      };
    }]);
})();