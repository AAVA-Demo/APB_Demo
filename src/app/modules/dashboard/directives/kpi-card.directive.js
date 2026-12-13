(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@',
        trend: '@'
      },
      template: '<div class="panel panel-primary kpi-card"><div class="panel-heading"><h3 class="panel-title"><i class="glyphicon glyphicon-{{icon}}"></i> {{title}}</h3></div><div class="panel-body"><h2>{{value | currency}}</h2><span class="trend" ng-if="trend">{{trend}}</span></div></div>'
    };
  }]);
})();