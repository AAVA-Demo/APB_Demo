(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DataRefreshService', ['$interval', 'DashboardService', function($interval, DashboardService) {
      var self = this;
      var refreshInterval = null;
      self.startAutoRefresh = function(userId, callback) {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(function() {
          DashboardService.getKPIData(userId).then(function(kpi) {
            callback(kpi);
          });
        }, 30000);
      };
      self.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();