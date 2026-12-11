(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiDisplay', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          label: '=',
          value: '=',
          format: '='
        },
        template: '<div class="kpi-card"><h4>{{ label }}</h4><div class="kpi-value">{{ formattedValue }}</div></div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.formattedValue = $filter('currency')(newVal || 0);
            } else {
              scope.formattedValue = newVal || 0;
            }
          });
        }
      };
    }]);
})();