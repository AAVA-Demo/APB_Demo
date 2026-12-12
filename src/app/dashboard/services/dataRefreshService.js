(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('DataRefreshService', ['$interval', '$rootScope', function($interval, $rootScope) {
      let refreshInterval = null;
      const REFRESH_INTERVAL_MS = 30000;
      this.startAutoRefresh = function() {
        if (refreshInterval) return;
        refreshInterval = $interval(function() {
          $rootScope.$broadcast('kpi:refresh');
        }, REFRESH_INTERVAL_MS);
      };
      this.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
      this.triggerRefresh = function() {
        $rootScope.$broadcast('kpi:refresh');
      };
    }]);
})();