(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DashboardRefreshService', ['$interval', '$rootScope', DashboardRefreshService]);
  function DashboardRefreshService($interval, $rootScope) {
    var self = this;
    var refreshInterval = null;
    var REFRESH_INTERVAL_MS = 10 * 60 * 1000;
    self.startAutoRefresh = function(callback) {
      self.stopAutoRefresh();
      refreshInterval = $interval(function() {
        callback();
        $rootScope.$broadcast('dashboard:refreshed', {timestamp: new Date()});
      }, REFRESH_INTERVAL_MS);
    };
    self.stopAutoRefresh = function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
  }
})();