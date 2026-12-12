(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        trend: '@'
      },
      template: '<div class="kpi-card"><div class="kpi-value">{{displayValue}}</div><div class="kpi-label">{{label}}</div></div>',
      link: function(scope) {
        scope.$watch('value', function(newVal) {
          if (typeof newVal === 'number') {
            scope.displayValue = '$' + newVal.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
          } else {
            scope.displayValue = newVal || 'N/A';
          }
        });
      }
    };
  }]);
})();