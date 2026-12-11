(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataRefreshService', ['$interval', 'CreditCardService', 'TransactionService', '$rootScope', function($interval, CreditCardService, TransactionService, $rootScope) {
      var self = this;
      var refreshInterval = null;
      self.startPolling = function(callback, intervalMs) {
        intervalMs = intervalMs || 30000;
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(function() {
          CreditCardService.getAllCards()
            .then(function(cards) {
              return TransactionService.getMonthlyData();
            })
            .then(function(data) {
              if (callback) {
                callback(data);
              }
              $rootScope.$broadcast('dataRefreshed', data);
            });
        }, intervalMs);
      };
      self.stopPolling = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();