(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DataRefreshService', ['$interval', 'CreditCardService', function($interval, CreditCardService) {
      var self = this;
      var refreshInterval = null;
      var refreshIntervalMs = 30000;
      var updateCallback = null;
      self.startAutoRefresh = function(callback) {
        updateCallback = callback;
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
        refreshInterval = $interval(function() {
          CreditCardService.getAllCards()
            .then(function(cards) {
              if (updateCallback) {
                updateCallback(cards);
              }
            })
            .catch(function(error) {
              console.error('Auto-refresh failed:', error);
            });
        }, refreshIntervalMs);
      };
      self.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
        updateCallback = null;
      };
      self.setRefreshInterval = function(intervalMs) {
        refreshIntervalMs = intervalMs;
      };
    }]);
  DataRefreshService.$inject = ['$interval', 'CreditCardService'];
})();