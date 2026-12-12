(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardRepositoryFactory', CardRepositoryFactory);
  CardRepositoryFactory.$inject = ['$http', '$q', '$cacheFactory'];
  function CardRepositoryFactory($http, $q, $cacheFactory) {
    const cache = $cacheFactory('cardRepositoryCache');
    const factory = {
      getCardsByIds: getCardsByIds
    };
    return factory;
    function getCardsByIds(cardIds) {
      if (!cardIds || !Array.isArray(cardIds) || cardIds.length === 0) {
        return $q.resolve([]);
      }
      const cacheKey = 'cards_' + cardIds.join('_');
      const cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.post('/api/cards/batch', { cardIds: cardIds }).then(function(response) {
        const cards = response.data || [];
        cache.put(cacheKey, cards);
        setTimeout(function() { cache.remove(cacheKey); }, 600000);
        return cards;
      }).catch(function(error) {
        return $q.reject('Failed to retrieve cards: ' + (error.data?.message || 'Unknown error'));
      });
    }
  }
})();