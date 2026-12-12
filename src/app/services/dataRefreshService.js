(function() {
  'use strict';
  angular.module('creditCardApp').service('dataRefreshService', ['$interval', '$rootScope', function($interval, $rootScope) {
    var refreshInterval = 30000;
    var intervalPromise = null;
    this.startPolling = function(callback) {
      if (intervalPromise) {
        $interval.cancel(intervalPromise);
      }
      intervalPromise = $interval(function() {
        callback();
      }, refreshInterval);
    };
    this.stopPolling = function() {
      if (intervalPromise) {
        $interval.cancel(intervalPromise);
        intervalPromise = null;
      }
    };
    $rootScope.$on('$destroy', this.stopPolling.bind(this));
  }]);
})();