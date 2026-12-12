(function() {
  'use strict';
  angular.module('dashboardModule').service('RefreshService', ['$interval', 'DashboardService', function($interval, DashboardService) {
    var refreshInterval = null;
    this.startAutoRefresh = function(callback, intervalMs) {
      if (refreshInterval) this.stopAutoRefresh();
      refreshInterval = $interval(function() {
        DashboardService.getKPIData().then(callback);
      }, intervalMs || 30000);
    };
    this.stopAutoRefresh = function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
  }]);
})();