(function() {
  'use strict';
  angular.module('creditCard.directives')
    .directive('kpiCard', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          label: '=',
          value: '=',
          format: '='
        },
        template: '<div class="kpi-card"><div class="kpi-value">{{ formattedValue }}</div><div class="kpi-label">{{ label }}</div></div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.formattedValue = $filter('currency')(newVal, '₹');
            } else {
              scope.formattedValue = newVal;
            }
          });
        }
      };
    }]);
})();