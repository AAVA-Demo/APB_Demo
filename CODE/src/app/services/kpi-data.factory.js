(function() {
  'use strict';
  angular.module('creditCardApp').factory('KPIDataFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('kpiCache');
    return {
      getCardData: function() {
        var cachedData = cache.get('cardData');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get('/api/cards/summary').then(function(response) {
          cache.put('cardData', response.data);
          setTimeout(function() { cache.remove('cardData'); }, 30000);
          return response.data;
        }, function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();