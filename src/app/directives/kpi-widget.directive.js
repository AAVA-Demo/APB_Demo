(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiWidget', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          label: '=',
          value: '=',
          format: '='
        },
        template: '<div class="kpi-card"><div class="kpi-value">{{displayValue}}</div><div class="kpi-label">{{label}}</div></div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.displayValue = $filter('currency')(newVal || 0);
            } else {
              scope.displayValue = $filter('number')(newVal || 0);
            }
          });
        }
      };
    }]);
})();