(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').factory('CardDetailsFactory', ['$http', '$q', function($http, $q) {
    var cache = null;
    var cacheTime = null;
    var CACHE_DURATION = 60000;
    return {
      getCards: function() {
        var now = new Date().getTime();
        if (cache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        return $http.get('/api/cards').then(function(response) {
          cache = response.data;
          cacheTime = now;
          return cache;
        }).catch(function(error) {
          return $q.reject(error);
        });
      },
      getCardById: function(cardId) {
        return $http.get('/api/cards/' + cardId).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();