(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataRefreshService', ['$interval', 'CreditCardService', 'TransactionService', function($interval, CreditCardService, TransactionService) {
      let refreshInterval = null;
      this.startRefresh = function(callback, intervalMs) {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(function() {
          callback();
        }, intervalMs || 30000);
        return refreshInterval;
      };
      this.stopRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();