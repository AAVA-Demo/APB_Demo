(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardService', ['$http', '$q', CreditCardService]);
  function CreditCardService($http, $q) {
    var cache = null;
    var cacheTime = null;
    var CACHE_DURATION = 120000;
    return {
      getDashboardSummary: getDashboardSummary
    };
    function getDashboardSummary() {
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
    }
  }
})();