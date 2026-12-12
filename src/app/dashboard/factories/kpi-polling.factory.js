(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('KpiPollingFactory', ['$interval', 'KpiDataService', function($interval, KpiDataService) {
      return {
        startPolling: function(callback, intervalMs) {
          intervalMs = intervalMs || 30000;
          return $interval(function() {
            KpiDataService.getKpiSummary().then(callback);
          }, intervalMs);
        },
        stopPolling: function(promise) {
          if (promise) {
            $interval.cancel(promise);
          }
        }
      };
    }]);
})();