(function() {
  'use strict';
  angular.module('app.dashboard').directive('kpiCard', function() {
    return {
      restrict: 'E',
      scope: {
        kpi: '='
      },
      template: '<div class="kpi-card"><h3><span class="glyphicon" ng-class="kpi.icon"></span> {{kpi.label}}</h3><div class="kpi-value">{{kpi.currency}} {{kpi.value | number:2}}</div></div>'
    };
  });
})();