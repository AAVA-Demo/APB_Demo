(function() {
  'use strict';
  angular.module('app.dashboard').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        format: '@'
      },
      template: '<div class="kpi-card"><h3>{{title}}</h3><div class="value">{{formattedValue}}</div></div>',
      link: function(scope) {
        scope.$watch('value', function(newVal) {
          if (scope.format === 'currency') {
            scope.formattedValue = '₹' + (newVal || 0).toLocaleString('en-IN');
          } else {
            scope.formattedValue = (newVal || 0).toLocaleString('en-IN');
          }
        });
      }
    };
  }]);
})();