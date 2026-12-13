(function() {
  'use strict';
  angular.module('app.dashboard').directive('kpiCard', function() {
    return {
      restrict: 'E',
      scope: {
        icon: '@',
        label: '@',
        value: '@',
        color: '@'
      },
      template: '<div class="kpi-card"><div class="row"><div class="col-xs-8"><p class="kpi-label">{{ label }}</p><p class="kpi-value">{{ value }}</p></div><div class="col-xs-4 text-right"><i class="fa kpi-icon" ng-class="icon" ng-style="{color: color}"></i></div></div></div>'
    };
  });
})();