(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('realtimeService', ['$interval', 'creditCardDataFactory', 'dashboardService', function($interval, creditCardDataFactory, dashboardService) {
      var self = this;
      var pollingInterval = null;
      self.startPolling = function(callback) {
        if (pollingInterval) {
          $interval.cancel(pollingInterval);
        }
        pollingInterval = $interval(function() {
          dashboardService.refreshKPIs().then(function(kpis) {
            if (callback) {
              callback(kpis);
            }
          });
        }, 30000);
      };
      self.stopPolling = function() {
        if (pollingInterval) {
          $interval.cancel(pollingInterval);
          pollingInterval = null;
        }
      };
    }]);
})();