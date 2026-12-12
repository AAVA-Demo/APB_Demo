(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '=',
          value: '=',
          format: '='
        },
        template: '<div class="kpi-card"><div class="kpi-value">{{formattedValue}}</div><div class="kpi-label">{{label}}</div></div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.formattedValue = '₹' + (newVal || 0).toLocaleString('en-IN');
            } else {
              scope.formattedValue = newVal || 0;
            }
          });
        }
      };
    }]);
})();