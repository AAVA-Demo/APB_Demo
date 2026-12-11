(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDataService', ['ApiFactory', '$q', '$cacheFactory', function(ApiFactory, $q, $cacheFactory) {
      const cache = $cacheFactory('cardDataCache');
      this.getAllCards = function(page, pageSize) {
        const cacheKey = 'cards_' + page + '_' + pageSize;
        const cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        const deferred = $q.defer();
        ApiFactory.get('/cards', { page: page, size: pageSize }).then(function(response) {
          cache.put(cacheKey, response.data);
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      this.getCardById = function(cardId) {
        const cacheKey = 'card_' + cardId;
        const cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        const deferred = $q.defer();
        ApiFactory.get('/cards/' + cardId).then(function(response) {
          cache.put(cacheKey, response.data);
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();