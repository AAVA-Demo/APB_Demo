(function() {
  'use strict';
  angular.module('app.dashboard')
    .factory('DataRefreshFactory', ['$interval', function($interval) {
      return {
        startAutoRefresh: function(callback, intervalMs) {
          return $interval(callback, intervalMs || 10000);
        },
        stopAutoRefresh: function(intervalPromise) {
          if (intervalPromise) {
            $interval.cancel(intervalPromise);
          }
        }
      };
    }]);
})();