(function() {
  'use strict';
  angular.module('app.cardManagement')
    .factory('CardService', ['$http', '$q', function($http, $q) {
      const cache = {};
      const CACHE_TTL = 300000;
      return {
        getAllCards: function() {
          const now = Date.now();
          if (cache.cards && (now - cache.cardsTimestamp < CACHE_TTL)) {
            return $q.resolve(cache.cards);
          }
          return $http.get('/api/cards')
            .then(function(response) {
              cache.cards = response.data;
              cache.cardsTimestamp = now;
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching cards:', error);
              return cache.cards || $q.reject(error);
            });
        },
        getCardById: function(cardId) {
          return $http.get('/api/cards/' + cardId)
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching card details:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();