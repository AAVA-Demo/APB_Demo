(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('RefreshService', ['$interval', '$rootScope', RefreshService]);
  function RefreshService($interval, $rootScope) {
    var self = this;
    var refreshInterval = null;
    self.startAutoRefresh = function(intervalSeconds, callback) {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
      refreshInterval = $interval(function() {
        $rootScope.$broadcast('refresh:triggered');
        if (callback) callback();
      }, intervalSeconds * 1000);
    };
    self.stopAutoRefresh = function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
    self.manualRefresh = function() {
      $rootScope.$broadcast('refresh:triggered');
    };
  }
})();