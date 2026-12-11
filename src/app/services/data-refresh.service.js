(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataRefreshService', ['$interval', 'KPIAggregationService', function($interval, KPIAggregationService) {
      var self = this;
      var refreshInterval = null;
      self.startAutoRefresh = function(callback) {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(function() {
          KPIAggregationService.getKPIs().then(function(kpi) {
            callback(kpi);
          });
        }, 5000);
      };
      self.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();