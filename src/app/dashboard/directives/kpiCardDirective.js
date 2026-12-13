(function() {
  'use strict';
  angular.module('app.dashboard')
  .directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="kpi-card"><div class="kpi-label">{{label}}</div><div class="kpi-value">₹{{value | number:0}}</div></div>'
    };
  }]);
})();