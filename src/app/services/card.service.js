(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      const cache = $cacheFactory('cardCache');
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards;
      this.getAllCards = function() {
        const cached = cache.get('allCards');
        if (cached) {
          return $q.resolve(cached);
        }
        return $http.get(baseUrl)
          .then(function(response) {
            cache.put('allCards', response.data);
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching cards:', error);
            return $q.reject(error);
          });
      };
      this.getCardById = function(cardId) {
        return $http.get(baseUrl + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card:', error);
            return $q.reject(error);
          });
      };
      this.clearCache = function() {
        cache.removeAll();
      };
    }]);
})();