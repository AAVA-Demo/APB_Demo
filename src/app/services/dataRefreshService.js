(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('dataRefreshService', ['$interval', 'kpiAggregationService', function($interval, kpiAggregationService) {
      let refreshInterval = null;
      this.startAutoRefresh = function(callback, intervalMs) {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(function() {
          kpiAggregationService.getKPIs().then(callback);
        }, intervalMs || 60000);
        return refreshInterval;
      };
      this.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();