(function() {
  'use strict';
  angular.module('creditCardModule').service('CardManagementService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
    var cache = $cacheFactory('cardCache');
    var CACHE_KEY = 'allCards';
    var CACHE_TTL = 60000;
    this.getAllCards = function() {
      var cached = cache.get(CACHE_KEY);
      if (cached && cached.timestamp && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return $q.resolve(cached.data);
      }
      return $http.get(API_CONFIG.BASE_URL + API_CONFIG.ENDPOINTS.CARDS, { timeout: API_CONFIG.TIMEOUT }).then(function(response) {
        var cards = response.data.cards || [];
        cache.put(CACHE_KEY, { data: cards, timestamp: Date.now() });
        return cards;
      }).catch(function() {
        return [];
      });
    };
  }]);
})();