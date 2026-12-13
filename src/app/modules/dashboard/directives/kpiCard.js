(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        value: '=',
        label: '@'
      },
      template: '<div class="kpi-card"><div class="kpi-value">{{value | currency:"₹":0}}</div><div class="kpi-label">{{label}}</div></div>'
    };
  }]);
})();