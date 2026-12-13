(function() {
  'use strict';
  angular.module('dashboard.module').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: { label: '=', value: '=', unit: '=', icon: '=' },
      template: '<div class="kpi-card"><span class="glyphicon {{icon}}"></span><h3>{{label}}</h3><div class="kpi-value">{{value | number:0}} <small>{{unit}}</small></div></div>'
    };
  }]);
})();