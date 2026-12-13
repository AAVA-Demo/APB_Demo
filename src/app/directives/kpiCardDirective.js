(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@',
          format: '@'
        },
        template: '<div class="kpi-card"><div class="kpi-icon"><span class="glyphicon {{icon}}"></span></div><div class="kpi-content"><h4>{{title}}</h4><p class="kpi-value">{{formattedValue}}</p></div></div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.formattedValue = '$' + (newVal || 0).toFixed(2);
            } else if (scope.format === 'percentage') {
              scope.formattedValue = (newVal || 0).toFixed(2) + '%';
            } else {
              scope.formattedValue = newVal || 0;
            }
          });
        }
      };
    }]);
})();