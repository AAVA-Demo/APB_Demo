(function() {
  'use strict';
  angular.module('dashboardModule', [])
    .service('dashboardService', ['creditCardDataFactory', 'kpiCalculationService', 'authService', '$q', function(creditCardDataFactory, kpiCalculationService, authService, $q) {
      var cachedKPIs = null;
      var cacheTimestamp = null;
      var CACHE_DURATION = 5 * 60 * 1000;
      this.loadDashboardData = function() {
        var now = Date.now();
        if (cachedKPIs && cacheTimestamp && (now - cacheTimestamp < CACHE_DURATION)) {
          return $q.resolve(cachedKPIs);
        }
        return authService.getToken().then(function(token) {
          return creditCardDataFactory.fetchAllCards();
        }).then(function(cards) {
          var kpis = kpiCalculationService.computeKPIs(cards);
          cachedKPIs = kpis;
          cacheTimestamp = Date.now();
          return kpis;
        });
      };
      this.invalidateCache = function() {
        cachedKPIs = null;
        cacheTimestamp = null;
      };
    }]);
})();