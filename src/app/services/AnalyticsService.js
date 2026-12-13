(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', function($http, $q) {
      var cache = null;
      var cacheTime = null;
      var CACHE_DURATION = 300000;
      this.getCategoryWiseSpending = function() {
        if (cache && cacheTime && (Date.now() - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        return $http.get('/api/transactions/analytics')
          .then(function(response) {
            cache = response.data;
            cacheTime = Date.now();
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching analytics:', error);
            return $q.reject(error);
          });
      };
    }]);
})();