(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('RefreshService', ['$interval', 'CreditCardService', function($interval, CreditCardService) {
      var self = this;
      var refreshInterval = null;
      self.startPolling = function(callback, intervalMs) {
        if (refreshInterval) {
          self.stopPolling();
        }
        refreshInterval = $interval(function() {
          CreditCardService.getKPIs().then(function(data) {
            callback(data);
          });
        }, intervalMs || 30000);
        return refreshInterval;
      };
      self.stopPolling = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();