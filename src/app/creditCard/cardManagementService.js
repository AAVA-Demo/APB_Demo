(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardManagementService', ['$http', '$q', 'API_CONFIG', 'CacheService', function($http, $q, API_CONFIG, CacheService) {
    var service = {};
    var selectedCardId = null;
    service.getUserCards = function(userId) {
      var cacheKey = 'user_cards_' + userId;
      var cached = CacheService.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userCards + '/' + userId + '/cards').then(function(response) {
        var cardIds = response.data.cardIds || [];
        var cardPromises = cardIds.map(function(cardId) {
          return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId);
        });
        return $q.all(cardPromises);
      }).then(function(cardResponses) {
        var cards = cardResponses.map(function(res) { return res.data; });
        CacheService.put(cacheKey, cards, 5);
        return cards;
      }).catch(function(error) {
        var fallback = CacheService.get(cacheKey + '_fallback');
        if (fallback) {
          return fallback;
        }
        return $q.reject(error);
      });
    };
    service.getCardById = function(cardId) {
      var cacheKey = 'card_' + cardId;
      var cached = CacheService.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId).then(function(response) {
        var card = response.data;
        CacheService.put(cacheKey, card, 5);
        return card;
      });
    };
    service.getCardSpendSummary = function(cardId) {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId + '/spending').then(function(response) {
        return response.data;
      });
    };
    service.setSelectedCard = function(cardId) {
      selectedCardId = cardId;
    };
    service.getSelectedCard = function() {
      return selectedCardId;
    };
    return service;
  }]);
})();