(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardDataFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('cardCache');
    return {
      getCards: function() {
        var cachedData = cache.get('cards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get('/api/cards').then(function(response) {
          cache.put('cards', response.data);
          return response.data;
        }, function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();