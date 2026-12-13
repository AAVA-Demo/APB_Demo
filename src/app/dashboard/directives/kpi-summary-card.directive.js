(function() {
  'use strict';
  angular.module('creditCardDashboard').directive('kpiSummaryCard', [function() {
    return {
      restrict: 'E',
      scope: {
        kpi: '=',
        icon: '@',
        label: '@'
      },
      template: '<div class="kpi-card"><h3><i class="glyphicon {{icon}}"></i> {{label}}</h3><div class="value">{{kpi | currency:"₹":0}}</div></div>'
    };
  }]);
})();