(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
    const baseUrl = API_CONFIG.baseUrl;
    const cache = $cacheFactory('cardCache');
    return {
      getAllCards: function() {
        const deferred = $q.defer();
        const cachedData = cache.get('allCards');
        if (cachedData) {
          deferred.resolve(cachedData);
        } else {
          $http.get(baseUrl + API_CONFIG.endpoints.cards).then(function(response) {
            cache.put('allCards', response.data);
            deferred.resolve(response.data);
          }, function(error) {
            deferred.reject(error);
          });
        }
        return deferred.promise;
      },
      getCardDetails: function(cardId) {
        const deferred = $q.defer();
        const cacheKey = 'card_' + cardId;
        const cachedData = cache.get(cacheKey);
        if (cachedData) {
          deferred.resolve(cachedData);
        } else {
          const url = baseUrl + API_CONFIG.endpoints.cardDetails.replace(':cardId', cardId);
          $http.get(url).then(function(response) {
            cache.put(cacheKey, response.data);
            deferred.resolve(response.data);
          }, function(error) {
            deferred.reject(error);
          });
        }
        return deferred.promise;
      },
      clearCache: function() {
        cache.removeAll();
      }
    };
  }]);
})();