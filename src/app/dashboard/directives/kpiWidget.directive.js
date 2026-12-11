(function() {
  'use strict';
  angular.module('dashboard.module').directive('kpiWidget', KpiWidgetDirective);
  KpiWidgetDirective.$inject = [];
  function KpiWidgetDirective() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '@',
        icon: '@',
        panelClass: '@'
      },
      template: '<div class="panel" ng-class="panelClass || \'panel-default\'"><div class="panel-heading"><i class="{{icon}}"></i> {{title}}</div><div class="panel-body"><h3>{{value}}</h3></div></div>'
    };
  }
})();