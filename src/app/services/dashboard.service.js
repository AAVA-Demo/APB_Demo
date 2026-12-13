(function() {
  'use strict';
  angular.module('creditCardApp').factory('DashboardService', ['$http', '$q', function($http, $q) {
    const cache = { data: null, timestamp: null };
    const CACHE_TTL = 300000;
    return {
      getDashboardData: function() {
        const now = Date.now();
        if (cache.data && cache.timestamp && (now - cache.timestamp) < CACHE_TTL) {
          return $q.resolve(cache.data);
        }
        return $http.get('/api/dashboard/kpis').then(function(response) {
          cache.data = response.data;
          cache.timestamp = now;
          return response.data;
        }).catch(function(error) {
          if (cache.data) {
            return cache.data;
          }
          return $q.reject(error);
        });
      }
    };
  }]);
})();