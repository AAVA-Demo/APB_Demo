(function() {
  'use strict';
  angular.module('creditCardDashboard').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        kpi: '='
      },
      template: '<div class="kpi-card">' +
                '  <div class="kpi-label">{{kpi.label}}</div>' +
                '  <div class="kpi-value">{{kpi.currency}} {{kpi.value | number:2}}</div>' +
                '  <div class="kpi-trend" ng-class="kpi.trend">' +
                '    <span ng-if="kpi.trend === \'up\'">▲</span>' +
                '    <span ng-if="kpi.trend === \'down\'">▼</span>' +
                '    <span ng-if="kpi.trend === \'neutral\'">●</span>' +
                '    {{kpi.percentageChange}}%' +
                '  </div>' +
                '</div>'
    };
  }]);
})();