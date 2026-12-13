(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiWidget', [kpiWidget]);
  function kpiWidget() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        currency: '@',
        icon: '@'
      },
      template: '<div class="kpi-widget"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{currency}}{{value | number:0}}</div></div></div>'
    };
  }
})();