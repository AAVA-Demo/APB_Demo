(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiTile', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="kpi-tile"><div class="kpi-icon"><i class="glyphicon glyphicon-{{icon}}"></i></div><div class="kpi-content"><div class="kpi-title">{{title}}</div><div class="kpi-value">{{value | currency}}</div></div></div>'
    };
  }]);
})();