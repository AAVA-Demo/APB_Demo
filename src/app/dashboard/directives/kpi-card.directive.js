(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          kpi: '='
        },
        template: '<div class="kpi-card">' +
                  '  <h4><span class="glyphicon {{ kpi.icon }}"></span> {{ kpi.label }}</h4>' +
                  '  <div class="value">{{ kpi.value | currency:"₹":0 }}</div>' +
                  '</div>'
      };
    }]);
})();