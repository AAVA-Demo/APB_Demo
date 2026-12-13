(function() {
  'use strict';
  angular.module('kpiDashboard.module').directive('kpiWidget', [function() {
    return {
      restrict: 'E',
      scope: { label: '=', value: '=', unit: '=', icon: '=' },
      template: '<div class="kpi-widget"><span class="glyphicon {{icon}}"></span><h3>{{label}}</h3><div class="kpi-value">{{value | number:0}} <small>{{unit}}</small></div></div>'
    };
  }]);
})();