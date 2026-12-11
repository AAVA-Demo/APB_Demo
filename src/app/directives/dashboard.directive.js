(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('dashboardDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          kpi: '='
        },
        template: '<div class="kpi-card"><h4>{{ kpi.label }}</h4><p>{{ kpi.value }}</p></div>'
      };
    }]);
})();