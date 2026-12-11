(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardFactory', ['$http', '$q', function($http, $q) {
    var cache = null;
    var cacheTime = null;
    var CACHE_DURATION = 30000;
    return {
      getCardsSummary: function() {
        var now = new Date().getTime();
        if (cache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        return $http.get('/api/cards/summary').then(function(response) {
          cache = response.data;
          cacheTime = now;
          return cache;
        }).catch(function(error) {
          return $q.reject(error);
        });
      },
      clearCache: function() {
        cache = null;
        cacheTime = null;
      }
    };
  }]);
})();