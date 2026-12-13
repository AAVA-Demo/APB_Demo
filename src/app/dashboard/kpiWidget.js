(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiWidget', [function() {
    return {
      restrict: 'E',
      scope: {
        kpiValue: '=',
        kpiLabel: '@',
        kpiIcon: '@'
      },
      template: '<div class="kpi-widget">' +
                '  <div class="kpi-icon">{{kpiIcon}}</div>' +
                '  <div class="kpi-value">₹{{kpiValue | number:0}}</div>' +
                '  <div class="kpi-label">{{kpiLabel}}</div>' +
                '</div>'
    };
  }]);
})();