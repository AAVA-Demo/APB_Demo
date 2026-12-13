(function() {
  'use strict';
  angular.module('creditCardManagementModule')
    .factory('CardCacheFactory', ['$cacheFactory', function($cacheFactory) {
      var cache = $cacheFactory('cardCache', {
        capacity: 50
      });
      return {
        get: function(key) {
          return cache.get(key);
        },
        put: function(key, value) {
          cache.put(key, value);
        },
        remove: function(key) {
          cache.remove(key);
        },
        removeAll: function() {
          cache.removeAll();
        }
      };
    }]);
})();