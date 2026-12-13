(function() {
  'use strict';
  angular.module('creditCardApp').service('DateRangeService', [function() {
    var self = this;
    self.getDefaultRange = function() {
      var end = new Date();
      var start = new Date();
      start.setMonth(start.getMonth() - 12);
      return { from: start.toISOString().split('T')[0], to: end.toISOString().split('T')[0] };
    };
  }]);
})();