(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardRepositoryFactory', ['$resource', '$cacheFactory', 'apiEndpoints', function($resource, $cacheFactory, apiEndpoints) {
      const cache = $cacheFactory('cardRepositoryCache', { capacity: 50 });
      const CardResource = $resource(apiEndpoints.cards, {}, {
        query: { method: 'GET', isArray: true, cache: cache }
      });
      const CACHE_EXPIRY = 5 * 60 * 1000;
      let lastFetchTime = 0;
      return {
        fetchCards: function() {
          const now = Date.now();
          if (now - lastFetchTime > CACHE_EXPIRY) {
            cache.removeAll();
            lastFetchTime = now;
          }
          return CardResource.query().$promise;
        },
        clearCache: function() {
          cache.removeAll();
          lastFetchTime = 0;
        }
      };
    }]);
})();