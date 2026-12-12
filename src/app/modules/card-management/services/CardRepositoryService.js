(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardRepositoryService', ['$http', '$cacheFactory', '$q', CardRepositoryService]);
  function CardRepositoryService($http, $cacheFactory, $q) {
    var service = this;
    var cache = $cacheFactory('cardCache', { capacity: 10 });
    service.getAllCards = function() {
      var cachedData = cache.get('allCards');
      if (cachedData) {
        return $q.resolve(cachedData);
      }
      return $http.get('/api/cards')
        .then(function(response) {
          cache.put('allCards', response.data);
          setTimeout(function() {
            cache.remove('allCards');
          }, 3000);
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
    };
  }
})();