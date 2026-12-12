(function() {
  'use strict';
  angular.module('creditCardApp').service('dataRefreshService', ['$interval', '$rootScope', function($interval, $rootScope) {
    const self = this;
    let refreshInterval = null;
    self.startPolling = function(callback, intervalMs) {
      intervalMs = intervalMs || 30000;
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
      refreshInterval = $interval(function() {
        callback();
        $rootScope.$broadcast('dataRefreshed');
      }, intervalMs);
    };
    self.stopPolling = function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
  }]);
})();