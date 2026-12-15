(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DashboardRefreshService', ['$interval', 'DashboardApiService', function($interval, DashboardApiService) {
      var self = this;
      var refreshInterval = null;
      self.startAutoRefresh = function(userId, callback, intervalSeconds) {
        intervalSeconds = intervalSeconds || 30;
        self.stopAutoRefresh();
        refreshInterval = $interval(function() {
          DashboardApiService.getDashboardData(userId).then(function(data) {
            if (callback) callback(data);
          });
        }, intervalSeconds * 1000);
      };
      self.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();