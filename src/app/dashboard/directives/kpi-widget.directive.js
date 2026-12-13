(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          format: '@'
        },
        template: '<div class="kpi-widget">' +
                  '<h4>{{title}}</h4>' +
                  '<div class="value">{{formattedValue}}</div>' +
                  '</div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.formattedValue = '$' + (newVal || 0).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
            } else {
              scope.formattedValue = newVal || 0;
            }
          });
        }
      };
    }]);
})();