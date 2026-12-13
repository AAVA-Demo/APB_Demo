(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '@',
          icon: '@'
        },
        template: '<div class="kpi-card"><h3>{{title}}</h3><div class="value">{{value}}</div></div>'
      };
    }]);
})();