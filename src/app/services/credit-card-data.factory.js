(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q', '$cacheFactory'];
  function CreditCardDataFactory($http, $q, $cacheFactory) {
    const cache = $cacheFactory('creditCardCache');
    const factory = {
      getAllCards: getAllCards
    };
    return factory;
    function getAllCards() {
      const cacheKey = 'allCards';
      const cached = cache.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get('/api/cards').then(function(response) {
        const cards = response.data || [];
        cache.put(cacheKey, cards);
        setTimeout(function() { cache.remove(cacheKey); }, 300000);
        return cards;
      }).catch(function(error) {
        return $q.reject('Failed to retrieve credit cards: ' + (error.data?.message || 'Unknown error'));
      });
    }
  }
})();