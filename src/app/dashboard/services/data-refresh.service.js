(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DataRefreshService', ['$interval', function($interval) {
      let refreshInterval = null;
      this.startAutoRefresh = function(callback, intervalMs) {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(callback, intervalMs);
      };
      this.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();