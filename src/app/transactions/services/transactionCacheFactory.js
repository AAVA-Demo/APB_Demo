(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .factory('TransactionCacheFactory', ['$cacheFactory', function($cacheFactory) {
      var cache = $cacheFactory('transactionCache', {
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