(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          format: '@'
        },
        template: '<div class="kpi-card">' +
                  '<div class="kpi-label">{{label}}</div>' +
                  '<div class="kpi-value">{{formattedValue}}</div>' +
                  '</div>',
        link: function(scope) {
          scope.$watch('value', function(newValue) {
            if (scope.format === 'currency') {
              scope.formattedValue = '₹' + (newValue || 0).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            } else {
              scope.formattedValue = newValue || 0;
            }
          });
        }
      };
    }]);
})();