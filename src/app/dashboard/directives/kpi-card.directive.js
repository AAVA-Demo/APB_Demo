(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').directive('kpiCard', function() {
    return {
      restrict: 'E',
      scope: {
        kpiName: '@',
        kpiValue: '@',
        kpiIcon: '@'
      },
      template: '<div class="kpi-card"><h3><i class="glyphicon {{kpiIcon}}"></i> {{kpiName}}</h3><div class="value">{{kpiValue}}</div></div>'
    };
  });
})();