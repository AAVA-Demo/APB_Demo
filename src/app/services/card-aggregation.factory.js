(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardAggregationFactory', ['$http', '$q', '$cacheFactory', 'API_CONFIG', CardAggregationFactory]);
  function CardAggregationFactory($http, $q, $cacheFactory, API_CONFIG) {
    var factory = {};
    var cache = $cacheFactory('cardCache');
    var CACHE_TTL = 5 * 60 * 1000;
    factory.fetchUserCards = function(userId) {
      var cacheKey = 'userCards_' + userId;
      var cached = cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return $q.resolve(cached.data);
      }
      return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/cards')
        .then(function(response) {
          var data = response.data;
          cache.put(cacheKey, {data: data, timestamp: Date.now()});
          return data;
        })
        .catch(function(error) {
          console.error('Error fetching user cards:', error);
          return $q.reject(error);
        });
    };
    factory.fetchCardDetails = function(cardId) {
      return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId, {timeout: 500})
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching card details:', error);
          return $q.reject(error);
        });
    };
    return factory;
  }
})();