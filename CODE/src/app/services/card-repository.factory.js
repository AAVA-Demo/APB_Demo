(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardRepositoryFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    var cache = $cacheFactory('cardRepoCache');
    return {
      getCards: function() {
        var cachedData = cache.get('repoCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get('/api/cards').then(function(response) {
          cache.put('repoCards', response.data);
          setTimeout(function() { cache.remove('repoCards'); }, 3000);
          return response.data;
        }, function(error) {
          return $q.reject(error);
        });
      }
    };
  }]);
})();