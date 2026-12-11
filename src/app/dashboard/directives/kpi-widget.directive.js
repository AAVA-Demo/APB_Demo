(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          value: '=',
          label: '@'
        },
        template: '<div class="kpi-card"><div class="kpi-value">{{formattedValue}}</div><div class="kpi-label">{{label}}</div></div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (newVal !== undefined && newVal !== null) {
              scope.formattedValue = '₹' + newVal.toLocaleString('en-IN');
            } else {
              scope.formattedValue = '₹0';
            }
          });
        }
      };
    }]);
})();