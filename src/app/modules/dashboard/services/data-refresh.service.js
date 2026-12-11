(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DataRefreshService', ['$interval', '$rootScope', function($interval, $rootScope) {
      var refreshInterval = null;
      var REFRESH_RATE = 60000;
      this.start = function() {
        if (refreshInterval) return;
        refreshInterval = $interval(function() {
          $rootScope.$broadcast('dashboard:refresh');
        }, REFRESH_RATE);
      };
      this.stop = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();