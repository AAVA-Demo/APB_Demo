(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          icon: '@'
        },
        template: '<div class="kpi-card"><div class="kpi-label"><i class="glyphicon" ng-class="icon"></i> {{label}}</div><div class="kpi-value">{{value | currency:"$":0}}</div></div>'
      };
    }]);
})();