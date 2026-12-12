(function() {
  'use strict';
  angular.module('creditCardApp').directive('kpiCard', function() {
    return {
      restrict: 'E',
      scope: {
        title: '=',
        value: '=',
        icon: '='
      },
      template: '<div class="panel panel-default kpi-card"><div class="panel-body"><span class="glyphicon {{icon}}"></span><h4>{{title}}</h4><h3>{{value | currency}}</h3></div></div>'
    };
  });
})();