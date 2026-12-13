(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDetailsService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var service = this;
      var API_BASE = '/api';
      var cache = $cacheFactory('cardDetailsCache');
      service.getCardDetails = function(cardId) {
        var cacheKey = 'card_' + cardId;
        var cachedData = cache.get(cacheKey);
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        var deferred = $q.defer();
        $http.get(API_BASE + '/cards/' + cardId + '/details')
          .then(function(response) {
            cache.put(cacheKey, response.data);
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      service.clearCache = function() {
        cache.removeAll();
      };
    }]);
})();