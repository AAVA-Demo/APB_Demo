(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardManagementService', ['CardApiFactory', '$q', '$cacheFactory', function(CardApiFactory, $q, $cacheFactory) {
      var self = this;
      var cache = $cacheFactory('cardCache');
      var CACHE_KEY = 'allCards';
      var CACHE_TTL = 300000;
      self.getAllCards = function() {
        var deferred = $q.defer();
        var cachedData = cache.get(CACHE_KEY);
        var now = new Date().getTime();
        if (cachedData && (now - cachedData.timestamp < CACHE_TTL)) {
          deferred.resolve(cachedData.data);
        } else {
          CardApiFactory.query().$promise.then(
            function(data) {
              cache.put(CACHE_KEY, {data: data, timestamp: now});
              deferred.resolve(data);
            },
            function(error) {
              deferred.reject(error);
            }
          );
        }
        return deferred.promise;
      };
      self.clearCache = function() {
        cache.remove(CACHE_KEY);
      };
    }]);
})();