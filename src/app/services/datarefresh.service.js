(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataRefreshService', ['$interval', 'KPIService', function($interval, KPIService) {
      let refreshInterval = null;
      this.startAutoRefresh = function(callback, intervalMs) {
        intervalMs = intervalMs || 30000;
        this.stopAutoRefresh();
        refreshInterval = $interval(function() {
          if (callback && typeof callback === 'function') {
            callback();
          }
        }, intervalMs);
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