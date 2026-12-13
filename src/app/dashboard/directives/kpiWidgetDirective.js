(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          icon: '@'
        },
        template: '<div class="kpi-widget"><div class="kpi-value">{{value | currency:"₹":0}}</div><div class="kpi-label">{{label}}</div></div>'
      };
    }]);
})();