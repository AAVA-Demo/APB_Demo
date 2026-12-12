(function() {
  'use strict';
  angular.module('creditCardApp').directive('kpiWidget', function() {
    return {
      restrict: 'E',
      scope: {
        title: '=',
        value: '=',
        icon: '='
      },
      template: '<div class="panel panel-info kpi-widget"><div class="panel-body"><span class="glyphicon {{icon}}"></span><h4>{{title}}</h4><h3>{{value | currency}}</h3></div></div>'
    };
  });
})();