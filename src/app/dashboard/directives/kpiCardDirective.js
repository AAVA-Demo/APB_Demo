(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', function() {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        icon: '@',
        format: '@'
      },
      template: '<div class="kpi-card panel panel-primary"><div class="panel-body"><div class="kpi-icon"><span class="glyphicon glyphicon-{{icon}}"></span></div><div class="kpi-content"><h4>{{label}}</h4><h2>{{formattedValue}}</h2></div></div></div>',
      link: function(scope) {
        scope.$watch('value', () => {
          if (scope.format === 'currency') {
            scope.formattedValue = '₹' + (scope.value || 0).toLocaleString('en-IN');
          } else {
            scope.formattedValue = (scope.value || 0).toLocaleString('en-IN');
          }
        });
      }
    };
  });
})();