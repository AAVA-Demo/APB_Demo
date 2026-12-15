(function() {
  'use strict';
  angular.module('creditCard.trends')
    .service('TrendsCacheService', ['$cacheFactory', function($cacheFactory) {
      var cache = $cacheFactory('trendsCache', { capacity: 10 });
      this.get = function(key) {
        return cache.get(key);
      };
      this.put = function(key, value) {
        cache.put(key, value);
      };
      this.clear = function() {
        cache.removeAll();
      };
    }]);
})();