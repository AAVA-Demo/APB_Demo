(function() {
  'use strict';
  angular.module('creditCardApp').service('RealtimeDataService', ['$interval', 'KpiAggregationService', function($interval, KpiAggregationService) {
    var self = this;
    var intervalPromise = null;
    var callbacks = [];
    self.startPolling = function(callback, intervalMs) {
      if (callback) callbacks.push(callback);
      if (intervalPromise) return;
      intervalMs = intervalMs || 60000;
      intervalPromise = $interval(function() {
        KpiAggregationService.calculateKpis().then(function(kpis) {
          callbacks.forEach(function(cb) { cb(kpis); });
        });
      }, intervalMs);
    };
    self.stopPolling = function() {
      if (intervalPromise) {
        $interval.cancel(intervalPromise);
        intervalPromise = null;
        callbacks = [];
      }
    };
  }]);
})();