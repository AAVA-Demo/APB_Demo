(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@',
        colorClass: '@'
      },
      template: '<div class="kpi-card"><i class="fa {{icon}} icon" ng-class="colorClass"></i><h3>{{title}}</h3><div class="value" ng-class="colorClass">{{value | currency:"₹":0}}</div><small class="text-muted">Last updated: {{lastUpdated | date:"short"}}</small></div>',
      link: function(scope) {
        scope.lastUpdated = new Date();
      }
    };
  }]);
})();