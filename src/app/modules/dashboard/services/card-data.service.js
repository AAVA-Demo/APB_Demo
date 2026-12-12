(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').factory('CardDataService', ['$http', '$q', function($http, $q) {
    var cache = null;
    var cacheTime = null;
    var CACHE_TTL = 120000;
    return {
      getCardSummary: function() {
        var now = Date.now();
        if (cache && cacheTime && (now - cacheTime < CACHE_TTL)) {
          return $q.resolve(cache);
        }
        var deferred = $q.defer();
        $http.get('/api/cards/summary').then(function(response) {
          cache = response.data;
          cacheTime = now;
          deferred.resolve(response.data);
        }, function(error) {
          var mockData = {
            totalLimit: 50000,
            availableCredit: 32500
          };
          cache = mockData;
          cacheTime = now;
          deferred.resolve(mockData);
        });
        return deferred.promise;
      }
    };
  }]);
})();