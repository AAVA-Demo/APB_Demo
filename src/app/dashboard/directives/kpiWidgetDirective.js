(function() {
  'use strict';
  angular.module('dashboard')
    .directive('kpiWidget', function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          format: '@'
        },
        template: '<div class="kpi-widget"><div class="kpi-value">{{ formattedValue }}</div><div class="kpi-label">{{ label }}</div></div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (newVal !== undefined && newVal !== null) {
              if (scope.format === 'currency') {
                scope.formattedValue = '₹' + newVal.toLocaleString('en-IN');
              } else {
                scope.formattedValue = newVal.toLocaleString('en-IN');
              }
            } else {
              scope.formattedValue = '-';
            }
          });
        }
      };
    });
})();