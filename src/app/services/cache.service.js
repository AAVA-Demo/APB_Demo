(function() {
  'use strict';
  angular.module('creditCardApp').service('CacheService', ['$cacheFactory', function($cacheFactory) {
    const cache = $cacheFactory('analyticsCache', { capacity: 50 });
    const self = this;
    self.get = function(key) {
      return cache.get(key);
    };
    self.put = function(key, value) {
      cache.put(key, value);
    };
    self.remove = function(key) {
      cache.remove(key);
    };
    self.removeAll = function() {
      cache.removeAll();
    };
  }]);
})();