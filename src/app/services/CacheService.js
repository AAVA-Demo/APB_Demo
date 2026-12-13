(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CacheService', ['$cacheFactory', CacheService]);
  function CacheService($cacheFactory) {
    var cache = $cacheFactory('creditCardCache', {
      capacity: 100
    });
    var TTL = 5 * 60 * 1000;
    this.put = function(key, value) {
      var item = {
        value: value,
        timestamp: Date.now()
      };
      cache.put(key, item);
    };
    this.get = function(key) {
      var item = cache.get(key);
      if (!item) return null;
      if (Date.now() - item.timestamp > TTL) {
        cache.remove(key);
        return null;
      }
      return item.value;
    };
    this.remove = function(key) {
      cache.remove(key);
    };
    this.clear = function() {
      cache.removeAll();
    };
  }
})();