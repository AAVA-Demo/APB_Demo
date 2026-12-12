(function() {
  'use strict';
  angular.module('app.dashboard')
    .service('RefreshService', ['$interval', '$rootScope', function($interval, $rootScope) {
      const self = this;
      let intervalPromise = null;
      self.startAutoRefresh = function(callback, intervalMs) {
        if (intervalPromise) {
          $interval.cancel(intervalPromise);
        }
        intervalPromise = $interval(function() {
          callback();
        }, intervalMs || 60000);
        return intervalPromise;
      };
      self.stopAutoRefresh = function() {
        if (intervalPromise) {
          $interval.cancel(intervalPromise);
          intervalPromise = null;
        }
      };
    }]);
})();