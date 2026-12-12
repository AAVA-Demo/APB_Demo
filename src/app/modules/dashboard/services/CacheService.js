(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CacheService', ['$cacheFactory', function($cacheFactory) {
      var cache = $cacheFactory('dashboardCache');
      var ttlMap = {};
      this.put = function(key, value, ttl) {
        cache.put(key, value);
        if (ttl) {
          ttlMap[key] = Date.now() + ttl;
        }
      };
      this.get = function(key) {
        if (ttlMap[key] && Date.now() > ttlMap[key]) {
          cache.remove(key);
          delete ttlMap[key];
          return null;
        }
        return cache.get(key);
      };
      this.remove = function(key) {
        cache.remove(key);
        delete ttlMap[key];
      };
      this.clear = function() {
        cache.removeAll();
        ttlMap = {};
      };
    }]);
})();