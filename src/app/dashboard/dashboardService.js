(function() {
  'use strict';
  angular.module('creditCardApp').factory('DashboardService', ['$http', '$q', 'API_CONFIG', 'CacheService', function($http, $q, API_CONFIG, CacheService) {
    var service = {};
    service.getKPIs = function(userId) {
      var cacheKey = 'dashboard_kpis_' + userId;
      var cached = CacheService.get(cacheKey);
      if (cached) {
        return $q.resolve(cached);
      }
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.dashboard, {
        params: { userId: userId }
      }).then(function(response) {
        var kpiData = response.data;
        CacheService.put(cacheKey, kpiData, 1);
        return kpiData;
      }).catch(function(error) {
        var fallback = CacheService.get(cacheKey + '_fallback');
        if (fallback) {
          return fallback;
        }
        return $q.reject(error);
      });
    };
    return service;
  }]);
})();