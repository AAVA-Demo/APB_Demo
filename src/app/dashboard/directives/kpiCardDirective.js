(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        kpiTitle: '@',
        kpiValue: '=',
        kpiIcon: '@'
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon {{kpiIcon}}"></span> {{kpiTitle}}</h3></div><div class="panel-body"><h2>{{kpiValue | currency}}</h2></div></div>'
    };
  }]);
})();