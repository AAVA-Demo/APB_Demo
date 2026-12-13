(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DataRefreshService', ['$interval', '$rootScope', DataRefreshService]);

  function DataRefreshService($interval, $rootScope) {
    var self = this;
    var refreshInterval;

    self.startAutoRefresh = function(callback, intervalSeconds) {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
      refreshInterval = $interval(function() {
        callback();
        $rootScope.$broadcast('data:refreshed');
      }, intervalSeconds * 1000);
    };

    self.stopAutoRefresh = function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
  }
})();