(function() {
  'use strict';
  angular.module('creditCardApp').factory('CacheService', ['$cacheFactory', function($cacheFactory) {
    var cache = $cacheFactory('appCache', {
      capacity: 50
    });
    return {
      get: function(key) {
        var cached = cache.get(key);
        if (cached && cached.expiry > Date.now()) {
          return cached.data;
        }
        cache.remove(key);
        return null;
      },
      put: function(key, data, ttlMinutes) {
        var ttl = ttlMinutes || 5;
        cache.put(key, {
          data: data,
          expiry: Date.now() + (ttl * 60 * 1000)
        });
      },
      remove: function(key) {
        cache.remove(key);
      },
      clear: function() {
        cache.removeAll();
      }
    };
  }]);
})();