(function() {
  'use strict';
  angular.module('creditCardApp').component('analyticsFilter', {
    templateUrl: 'src/app/analytics/views/analytics-filter.html',
    bindings: {
      filters: '=',
      categories: '<',
      onApply: '&',
      onReset: '&'
    },
    controller: ['$scope', function($scope) {
      var ctrl = this;
      ctrl.apply = function() {
        if (ctrl.onApply) {
          ctrl.onApply();
        }
      };
      ctrl.reset = function() {
        if (ctrl.onReset) {
          ctrl.onReset();
        }
      };
    }]
  });
})();