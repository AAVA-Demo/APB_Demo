(function() {
  'use strict';
  angular.module('creditCardApp').service('DataRefreshService', DataRefreshService);
  DataRefreshService.$inject = ['$interval', 'KPIAggregationService'];
  function DataRefreshService($interval, KPIAggregationService) {
    var service = {
      startPolling: startPolling,
      stopPolling: stopPolling
    };
    var intervalPromise = null;
    return service;
    function startPolling(callback, intervalMs) {
      if (intervalPromise) return;
      intervalMs = intervalMs || 30000;
      intervalPromise = $interval(function() {
        KPIAggregationService.getKPIs().then(function(kpis) {
          if (callback) callback(kpis);
        });
      }, intervalMs);
    }
    function stopPolling() {
      if (intervalPromise) {
        $interval.cancel(intervalPromise);
        intervalPromise = null;
      }
    }
  }
})();