(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiWidget', kpiWidget);
  kpiWidget.$inject = ['$filter'];
  function kpiWidget($filter) {
    return {
      restrict: 'E',
      scope: {
        label: '@',
        value: '=',
        format: '@'
      },
      template: '<div class="kpi-widget panel panel-default"><div class="panel-body"><h4 class="kpi-label">{{label}}</h4><p class="kpi-value">{{displayValue}}</p></div></div>',
      link: function(scope) {
        scope.$watch('value', function(newVal) {
          if (scope.format === 'currency') {
            scope.displayValue = $filter('currency')(newVal || 0);
          } else {
            scope.displayValue = newVal || 0;
          }
        });
      }
    };
  }
})();