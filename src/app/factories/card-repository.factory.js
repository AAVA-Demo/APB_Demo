(function() {
  'use strict';
  angular.module('cardManagementModule')
    .factory('CardRepositoryFactory', ['$cacheFactory', CardRepositoryFactory]);
  function CardRepositoryFactory($cacheFactory) {
    var cache = $cacheFactory('cardCache');
    var CACHE_KEY = 'allCards';
    var factory = {
      getCachedCards: getCachedCards,
      cacheCards: cacheCards,
      clearCache: clearCache
    };
    return factory;
    function getCachedCards() {
      return cache.get(CACHE_KEY);
    }
    function cacheCards(cards) {
      cache.put(CACHE_KEY, cards);
    }
    function clearCache() {
      cache.remove(CACHE_KEY);
    }
  }
})();