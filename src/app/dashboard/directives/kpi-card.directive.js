(function() {
  'use strict';
  angular.module('app.dashboard').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        icon: '@',
        label: '@',
        value: '=',
        format: '@'
      },
      template: '<div class="kpi-card"><div class="kpi-icon"><i class="glyphicon glyphicon-{{icon}}"></i></div><div class="kpi-content"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{displayValue}}</div></div></div>',
      link: function(scope) {
        scope.$watch('value', function(newVal) {
          if (scope.format === 'currency') {
            scope.displayValue = '₹' + (newVal || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
          } else {
            scope.displayValue = newVal || 0;
          }
        });
      }
    };
  }]);
})();