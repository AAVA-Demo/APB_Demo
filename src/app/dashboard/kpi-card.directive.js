(function() {
  'use strict';
  angular.module('creditCardApp').directive('kpiCard', ['$filter', function($filter) {
    return {
      restrict: 'E',
      scope: {
        kpi: '='
      },
      template: '<div class="kpi-card">' +
                '  <div class="icon"><span class="glyphicon {{kpi.icon}}"></span></div>' +
                '  <div class="label">{{kpi.label}}</div>' +
                '  <div class="value">{{kpi.value | currency:"₹":0}}</div>' +
                '  <div ng-if="kpi.trend" class="trend">' +
                '    <span ng-if="kpi.trend === \'up\'" style="color: #e74c3c;">▲ {{kpi.trendPercentage}}%</span>' +
                '    <span ng-if="kpi.trend === \'down\'" style="color: #2ecc71;">▼ {{kpi.trendPercentage}}%</span>' +
                '    <span ng-if="kpi.trend === \'neutral\'" style="color: #95a5a6;">— {{kpi.trendPercentage}}%</span>' +
                '  </div>' +
                '</div>'
    };
  }]);
})();