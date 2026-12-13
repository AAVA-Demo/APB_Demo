(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('PollingService', PollingService);
  PollingService.$inject = ['$interval', '$rootScope'];
  function PollingService($interval, $rootScope) {
    var pollingPromise = null;
    this.startPolling = function(callback, intervalMs) {
      if (pollingPromise) {
        this.stopPolling();
      }
      intervalMs = intervalMs || 60000;
      pollingPromise = $interval(callback, intervalMs);
      return pollingPromise;
    };
    this.stopPolling = function() {
      if (pollingPromise) {
        $interval.cancel(pollingPromise);
        pollingPromise = null;
      }
    };
  }
})();