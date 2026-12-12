(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('DataRefreshService', ['$interval', 'DataAggregationService', function($interval, DataAggregationService) {
      let refreshInterval = null;
      this.startRefresh = function(callback, intervalMs) {
        intervalMs = intervalMs || 45000;
        this.stopRefresh();
        callback();
        refreshInterval = $interval(function() {
          callback();
        }, intervalMs);
      };
      this.stopRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();