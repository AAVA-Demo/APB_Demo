(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('PollingService', ['$interval', function($interval) {
      var self = this;
      var intervals = [];
      self.startPolling = function(callback, delay) {
        var intervalPromise = $interval(callback, delay || 30000);
        intervals.push(intervalPromise);
        return intervalPromise;
      };
      self.stopPolling = function(intervalPromise) {
        $interval.cancel(intervalPromise);
        var index = intervals.indexOf(intervalPromise);
        if (index > -1) {
          intervals.splice(index, 1);
        }
      };
      self.stopAll = function() {
        intervals.forEach(function(interval) {
          $interval.cancel(interval);
        });
        intervals = [];
      };
    }]);
})();