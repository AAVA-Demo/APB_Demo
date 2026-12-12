angular.module('creditCardApp').service('CardDataService', ['$http', '$q', '$cacheFactory', 'AuthService', function($http, $q, $cacheFactory, AuthService) {
  var cache = $cacheFactory('cardDataCache');
  var CACHE_TTL = 300000;
  var BASE_URL = '/api/cards';

  this.getAllCards = function() {
    var cacheKey = 'allCards';
    var cached = cache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
      return $q.resolve(cached.data);
    }
    return AuthService.validateToken().then(function() {
      return $http.get(BASE_URL, {
        headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
      }).then(function(response) {
        cache.put(cacheKey, { data: response.data, timestamp: Date.now() });
        return response.data;
      });
    });
  };

  this.getCardDetails = function(cardId) {
    var cacheKey = 'card_' + cardId;
    var cached = cache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
      return $q.resolve(cached.data);
    }
    return AuthService.validateToken().then(function() {
      return $http.get(BASE_URL + '/' + cardId, {
        headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
      }).then(function(response) {
        cache.put(cacheKey, { data: response.data, timestamp: Date.now() });
        return response.data;
      });
    });
  };

  this.clearCache = function() {
    cache.removeAll();
  };
}]);