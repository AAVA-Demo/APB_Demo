(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardRepositoryService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      const self = this;
      const cache = $cacheFactory('cardRepositoryCache');
      const CACHE_DURATION = 300000;
      self.getCardsByUserId = function(userId) {
        const cacheKey = 'cards_userId_' + userId;
        const cached = cache.get(cacheKey);
        if (cached && (Date.now() - cached.timestamp < CACHE_DURATION)) {
          return $q.resolve(cached.data);
        }
        return $http.get(API_CONFIG.baseUrl + '/cards', { params: { userId: userId } })
          .then(function(response) {
            cache.put(cacheKey, { data: response.data, timestamp: Date.now() });
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getCardById = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId)
          .then(function(response) {
            return response.data;
          });
      };
      self.updateCard = function(cardId, cardData) {
        return $http.put(API_CONFIG.baseUrl + '/cards/' + cardId, cardData)
          .then(function(response) {
            cache.removeAll();
            return response.data;
          });
      };
    }]);
})();