(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('RefreshService', ['$interval', function($interval) {
      let refreshTimer = null;
      const REFRESH_INTERVAL = 300000;
      this.startAutoRefresh = function(callback) {
        if (refreshTimer) {
          this.stopAutoRefresh();
        }
        refreshTimer = $interval(callback, REFRESH_INTERVAL);
      };
      this.stopAutoRefresh = function() {
        if (refreshTimer) {
          $interval.cancel(refreshTimer);
          refreshTimer = null;
        }
      };
    }]);
})();