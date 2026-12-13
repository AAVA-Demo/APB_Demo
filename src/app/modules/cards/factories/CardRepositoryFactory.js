(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('CardRepositoryFactory', ['$http', '$q', 'API_CONFIG', 'AuthService', function($http, $q, API_CONFIG, AuthService) {
      const factory = {};
      const cache = {};
      factory.getUserCards = function(userId) {
        const cacheKey = 'userCards_' + userId;
        if (cache[cacheKey]) {
          return $q.resolve(cache[cacheKey]);
        }
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards,
          params: {userId: userId},
          headers: {'Authorization': 'Bearer ' + AuthService.getToken()},
          timeout: API_CONFIG.timeout
        })
        .then(function(response) {
          const cards = response.data || [];
          cache[cacheKey] = cards;
          return cards;
        })
        .catch(function(error) {
          console.error('CardRepositoryFactory getUserCards error:', error);
          return $q.reject(error);
        });
      };
      factory.getCardById = function(cardId) {
        const cacheKey = 'card_' + cardId;
        if (cache[cacheKey]) {
          return $q.resolve(cache[cacheKey]);
        }
        return $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId,
          headers: {'Authorization': 'Bearer ' + AuthService.getToken()},
          timeout: API_CONFIG.timeout
        })
        .then(function(response) {
          const card = response.data;
          cache[cacheKey] = card;
          return card;
        })
        .catch(function(error) {
          console.error('CardRepositoryFactory getCardById error:', error);
          return $q.reject(error);
        });
      };
      return factory;
    }]);
})();