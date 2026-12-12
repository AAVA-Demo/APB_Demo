(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPIService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var cache = $cacheFactory('kpiCache');
      var CACHE_KEY = 'dashboardKPIs';
      var CACHE_TTL = 30000;
      
      function getKPIs(userId) {
        var cached = cache.get(CACHE_KEY);
        if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        return $http.get('/api/dashboard/kpis', {
          params: { userId: userId || 'user123' }
        }).then(function(response) {
          var kpiData = response.data;
          cache.put(CACHE_KEY, {
            data: kpiData,
            timestamp: Date.now()
          });
          return kpiData;
        }).catch(function(error) {
          console.error('KPI fetch error:', error);
          return $q.reject(error);
        });
      }
      
      function getMockKPIs() {
        return $q.resolve({
          monthlySpend: 12450.75,
          totalCreditLimit: 150000,
          availableCredit: 98250.50,
          outstandingAmount: 51749.50,
          lastUpdated: new Date().toISOString()
        });
      }
      
      return {
        getKPIs: getKPIs,
        getMockKPIs: getMockKPIs
      };
    }]);
})();