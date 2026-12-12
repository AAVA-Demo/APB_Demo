(function() {
  'use strict';
  angular.module('app.multicard')
    .service('CardRepositoryService', ['$http', '$cacheFactory', 'API_ENDPOINTS', 'AuthService', function($http, $cacheFactory, API_ENDPOINTS, AuthService) {
      const self = this;
      const cache = $cacheFactory('cardCache');
      const CACHE_TTL = 300000;
      self.getUserCards = function() {
        const userId = AuthService.getUserId();
        const cacheKey = 'userCards_' + userId;
        const cachedData = cache.get(cacheKey);
        if (cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
          return Promise.resolve(cachedData.cards);
        }
        const url = API_ENDPOINTS.USER_CARDS.replace(':userId', userId);
        return $http.get(url, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getAuthToken() }
        })
        .then(function(response) {
          const cards = response.data || [];
          cache.put(cacheKey, { cards: cards, timestamp: Date.now() });
          return cards;
        })
        .catch(function(error) {
          console.error('Failed to fetch user cards:', error);
          return [];
        });
      };
    }]);
})();