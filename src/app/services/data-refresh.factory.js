(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('DataRefreshFactory', ['$interval', 'KpiDataService', function($interval, KpiDataService) {
      let refreshInterval = null;
      return {
        startRefresh: function(callback, intervalMs) {
          intervalMs = intervalMs || 300000;
          if (refreshInterval) {
            $interval.cancel(refreshInterval);
          }
          refreshInterval = $interval(function() {
            KpiDataService.fetchKpiData().then(callback);
          }, intervalMs);
          return refreshInterval;
        },
        stopRefresh: function() {
          if (refreshInterval) {
            $interval.cancel(refreshInterval);
            refreshInterval = null;
          }
        }
      };
    }]);
})();