(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const cache = {};
      const CACHE_TTL = 30000;
      this.getKpiData = function() {
        const now = Date.now();
        if (cache.data && cache.timestamp && (now - cache.timestamp) < CACHE_TTL) {
          return $q.resolve(cache.data);
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.kpis)
          .then(response => {
            cache.data = response.data;
            cache.timestamp = now;
            return response.data;
          })
          .catch(error => {
            console.error('KPI data fetch failed:', error);
            return $q.reject(error);
          });
      };
    }]);
})();