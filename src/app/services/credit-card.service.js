(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('creditCardCache');
    var CACHE_KEY = 'allCards';
    var CACHE_TTL = 30000;
    this.getCards = function() {
      var cached = cache.get(CACHE_KEY);
      if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return $q.resolve(cached.data);
      }
      return $http.get('/api/cards').then(function(response) {
        var cards = response.data || [];
        cache.put(CACHE_KEY, { data: cards, timestamp: Date.now() });
        return cards;
      }).catch(function(error) {
        if (cached) return cached.data;
        return $q.reject(error);
      });
    };
    this.getCardById = function(cardId) {
      return this.getCards().then(function(cards) {
        return cards.find(function(c) { return c.id === cardId; });
      });
    };
  }]);
})();