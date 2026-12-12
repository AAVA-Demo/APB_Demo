(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '=',
          value: '=',
          icon: '='
        },
        template: '<div class="kpi-card">' +
                  '  <div><span class="glyphicon {{icon}}"></span></div>' +
                  '  <div class="kpi-value">${{value | number:2}}</div>' +
                  '  <div class="kpi-label">{{label}}</div>' +
                  '</div>'
      };
    }]);
})();