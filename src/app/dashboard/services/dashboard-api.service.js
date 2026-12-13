(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('DashboardApiService', ['$http', '$q', 'DataAggregationService', 'AuthService', DashboardApiService]);
  function DashboardApiService($http, $q, DataAggregationService, AuthService) {
    const cache = {};
    const CACHE_TTL = 300000;
    this.getDashboardData = function() {
      const now = Date.now();
      if (cache.data && cache.timestamp && (now - cache.timestamp < CACHE_TTL)) {
        return $q.resolve(cache.data);
      }
      return DataAggregationService.aggregateAllCards().then(function(data) {
        cache.data = data;
        cache.timestamp = now;
        return data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.clearCache = function() {
      cache.data = null;
      cache.timestamp = null;
    };
  }
})();