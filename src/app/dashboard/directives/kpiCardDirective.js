(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        unit: '@',
        icon: '@'
      },
      template: '<div class="kpi-card"><div><i class="fa {{icon}} fa-2x" style="color:#3498db;"></i></div><div class="kpi-value">{{unit}}{{value | number:2}}</div><div class="kpi-label">{{label}}</div></div>'
    };
  }]);
})();