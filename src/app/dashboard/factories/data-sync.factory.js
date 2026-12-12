(function() {
  'use strict';
  angular.module('dashboardModule').factory('DataSyncFactory', ['$interval', 'KPIService', function($interval, KPIService) {
    var refreshInterval = 10 * 60 * 1000;
    var intervalPromise = null;
    return {
      startSync: function(callback) {
        if (intervalPromise) return;
        intervalPromise = $interval(function() {
          KPIService.getAggregatedKPIs().then(function(data) {
            callback(data);
          });
        }, refreshInterval);
      },
      stopSync: function() {
        if (intervalPromise) {
          $interval.cancel(intervalPromise);
          intervalPromise = null;
        }
      }
    };
  }]);
})();