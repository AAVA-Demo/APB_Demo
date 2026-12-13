(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        icon: '@'
      },
      template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title"><span class="glyphicon {{icon}}"></span> {{title}}</h3></div><div class="panel-body"><h2>{{value | currency:"₹":0}}</h2></div></div>'
    };
  }]);
})();