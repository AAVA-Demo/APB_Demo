(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', '$resource', 'API_ENDPOINTS', '$cacheFactory', function($http, $q, $resource, API_ENDPOINTS, $cacheFactory) {
      var cache = $cacheFactory('cardServiceCache');
      this.getAllCards = function() {
        var cachedData = cache.get('allCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get(API_ENDPOINTS.cardsAll).then(function(response) {
          cache.put('allCards', response.data, {maxAge: 300000});
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      this.getCardDetails = function(cardId) {
        return $http.get(API_ENDPOINTS.cardDetails.replace(':cardId', cardId)).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();