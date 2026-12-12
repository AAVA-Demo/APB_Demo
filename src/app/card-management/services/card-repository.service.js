(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardRepositoryService', ['$http', '$q', '$cacheFactory', 'UserProfileService', 'API_CONFIG', function($http, $q, $cacheFactory, UserProfileService, API_CONFIG) {
      const self = this;
      const cache = $cacheFactory('cardCache');
      self.getCardDetails = function(cardId) {
        const cached = cache.get(cardId);
        if (cached) {
          return $q.resolve(cached);
        }
        return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId)
          .then(function(response) {
            cache.put(cardId, response.data);
            return response.data;
          })
          .catch(function(error) {
            return $q.reject('Failed to fetch card details: ' + (error.data ? error.data.message : 'Unknown error'));
          });
      };
      self.invalidateCache = function(cardId) {
        if (cardId) {
          cache.remove(cardId);
        } else {
          cache.removeAll();
        }
      };
    }]);
})();