(function() {
  'use strict';
  angular.module('creditCardApp').service('DataRefreshService', ['$interval', 'KPIAggregationService', function($interval, KPIAggregationService) {
    var intervalPromise = null;
    this.startPolling = function(callback) {
      if (intervalPromise) return;
      intervalPromise = $interval(function() {
        KPIAggregationService.getKPIs().then(function(kpis) {
          if (callback) callback(kpis);
        });
      }, 60000);
    };
    this.stopPolling = function() {
      if (intervalPromise) {
        $interval.cancel(intervalPromise);
        intervalPromise = null;
      }
    };
  }]);
})();