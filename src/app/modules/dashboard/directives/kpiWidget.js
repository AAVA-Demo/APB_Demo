(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          label: '@',
          value: '=',
          icon: '@',
          format: '@'
        },
        template: '<div class="kpi-widget panel panel-default">' +
                  '  <div class="panel-body">' +
                  '    <div class="kpi-icon"><i class="glyphicon glyphicon-{{icon}}"></i></div>' +
                  '    <div class="kpi-content">' +
                  '      <h4>{{label}}</h4>' +
                  '      <h2>{{formattedValue}}</h2>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.formattedValue = '$' + (newVal || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
            } else {
              scope.formattedValue = newVal || 0;
            }
          });
        }
      };
    }]);
})();