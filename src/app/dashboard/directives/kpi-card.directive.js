(function() {
  'use strict';
  angular.module('dashboard.module')
    .directive('kpiCard', [kpiCard]);
  function kpiCard() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        icon: '@',
        trend: '@'
      },
      template: '<div class="kpi-card">' +
                '  <div class="kpi-label"><i class="glyphicon glyphicon-{{icon}}"></i> {{label}}</div>' +
                '  <div class="kpi-value">{{value | currency:"₹":0}}</div>' +
                '  <div class="kpi-trend" ng-class="trend"><span ng-if="trend">{{trend === \'up\' ? \'▲\' : \'▼\'}}</span></div>' +
                '</div>'
    };
  }
})();