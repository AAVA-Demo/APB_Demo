(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('dashboardService', ['$q', 'dataAggregationService', 'kpiCalculatorService', function($q, dataAggregationService, kpiCalculatorService) {
      const cache = {};
      const CACHE_TTL = 60000;
      this.loadKPIs = function() {
        const now = Date.now();
        if (cache.data && cache.timestamp && (now - cache.timestamp < CACHE_TTL)) {
          return $q.resolve(cache.data);
        }
        return dataAggregationService.aggregateCardData()
          .then(function(cardData) {
            const kpis = kpiCalculatorService.calculateKPIs(cardData);
            cache.data = kpis;
            cache.timestamp = now;
            return kpis;
          });
      };
      this.clearCache = function() {
        cache.data = null;
        cache.timestamp = null;
      };
    }]);
})();