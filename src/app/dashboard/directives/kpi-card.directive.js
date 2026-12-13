(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('kpiCard', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          value: '=',
          label: '@',
          format: '@'
        },
        template: '<div class="kpi-card">' +
                  '  <div class="kpi-value">{{ formattedValue }}</div>' +
                  '  <div class="kpi-label">{{ label }}</div>' +
                  '</div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.formattedValue = $filter('currency')(newVal, '₹');
            } else if (scope.format === 'number') {
              scope.formattedValue = $filter('number')(newVal);
            } else {
              scope.formattedValue = newVal;
            }
          });
        }
      };
    }]);
})();