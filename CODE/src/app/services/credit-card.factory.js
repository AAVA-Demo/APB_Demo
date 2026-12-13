(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('ccCache');
    return {
      getAllCards: function() {
        var cachedData = cache.get('allCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get('/api/cards/summary').then(function(response) {
          cache.put('allCards', response.data);
          setTimeout(function() { cache.remove('allCards'); }, 30000);
          return response.data;
        }, function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();