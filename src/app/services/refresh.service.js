(function() {
  'use strict';
  angular.module('creditCardApp').service('RefreshService', ['$interval', function($interval) {
    this.startAutoRefresh = function(callback, intervalMs) {
      return $interval(callback, intervalMs);
    };
    this.stopAutoRefresh = function(promise) {
      if (promise) {
        $interval.cancel(promise);
      }
    };
  }]);
})();