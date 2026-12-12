(function() {
  'use strict';
  angular.module('creditCardApp').factory('creditCardFactory', ['$http', '$cacheFactory', function($http, $cacheFactory) {
    const cache = $cacheFactory('creditCardCache');
    const factory = {};
    factory.fetchAllCards = function() {
      const cachedCards = cache.get('allCards');
      if (cachedCards) {
        return Promise.resolve(cachedCards);
      }
      return $http.get('/api/cards').then(function(response) {
        cache.put('allCards', response.data);
        return response.data;
      }).catch(function(error) {
        console.error('Failed to fetch cards:', error);
        return [];
      });
    };
    factory.getCardById = function(cardId) {
      const cachedCards = cache.get('allCards');
      if (cachedCards) {
        const card = cachedCards.find(function(c) { return c.cardId === cardId; });
        if (card) {
          return Promise.resolve(card);
        }
      }
      return $http.get('/api/cards/' + cardId).then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Failed to fetch card details:', error);
        throw error;
      });
    };
    factory.clearCache = function() {
      cache.removeAll();
    };
    return factory;
  }]);
})();