(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataService', ['$http', '$q', '$window', 'API_CONFIG', function($http, $q, $window, API_CONFIG) {
      var cache = {};
      var CACHE_KEY = 'creditCardCache';
      var CACHE_EXPIRY = 300000;
      function loadCache() {
        var cached = $window.localStorage.getItem(CACHE_KEY);
        if (cached) {
          var data = JSON.parse(cached);
          if (Date.now() - data.timestamp < CACHE_EXPIRY) {
            cache = data.cards;
          }
        }
      }
      function saveCache() {
        $window.localStorage.setItem(CACHE_KEY, JSON.stringify({
          cards: cache,
          timestamp: Date.now()
        }));
      }
      loadCache();
      return {
        getAllUserCards: function() {
          return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
            .then(function(response) {
              response.data.forEach(function(card) {
                cache[card.cardId] = card;
              });
              saveCache();
              return response.data;
            });
        },
        getCardDetails: function(cardIds) {
          var promises = cardIds.map(function(cardId) {
            if (cache[cardId]) {
              return $q.resolve(cache[cardId]);
            }
            return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId)
              .then(function(response) {
                cache[cardId] = response.data;
                saveCache();
                return response.data;
              });
          });
          return $q.all(promises);
        },
        getCardSpendAnalysis: function(cardId) {
          return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId + '/spend')
            .then(function(response) {
              return response.data;
            });
        }
      };
    }]);
})();