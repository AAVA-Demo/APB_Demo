(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('RefreshService', ['$interval', 'KPIService', 'CreditCardService', function($interval, KPIService, CreditCardService) {
      var self = this;
      var refreshInterval = null;
      self.startRefresh = function(callback, intervalMs) {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(function() {
          KPIService.getKPIs().then(function(kpis) {
            callback(kpis, null);
          }, function(error) {
            callback(null, error);
          });
        }, intervalMs || 60000);
      };
      self.stopRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();