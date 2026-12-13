(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="kpi-card"><div class="kpi-icon" ng-if="icon">{{icon}}</div><h3>{{label}}</h3><div class="kpi-value">{{value | currency}}</div></div>'
    };
  }]);
})();