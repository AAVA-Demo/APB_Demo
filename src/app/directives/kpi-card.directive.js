(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          format: '='
        },
        template: '<div class="kpi-card">' +
                  '  <h3>{{title}}</h3>' +
                  '  <div class="kpi-value">{{formattedValue}}</div>' +
                  '</div>',
        link: function(scope) {
          scope.$watch('value', function(newValue) {
            if (scope.format === 'currency') {
              scope.formattedValue = $filter('currency')(newValue || 0);
            } else if (scope.format === 'number') {
              scope.formattedValue = $filter('number')(newValue || 0);
            } else {
              scope.formattedValue = newValue || 0;
            }
          });
        }
      };
    }]);
})();