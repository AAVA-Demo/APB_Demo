(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('transactionCacheFactory', [function() {
      let cache = null;
      const CACHE_TTL = 300000;
      let cacheTimestamp = null;
      return {
        getCachedTransactions: function() {
          if (cache && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_TTL)) {
            return cache;
          }
          return null;
        },
        cacheTransactions: function(data) {
          cache = data;
          cacheTimestamp = Date.now();
        },
        clearCache: function() {
          cache = null;
          cacheTimestamp = null;
        }
      };
    }]);
})();