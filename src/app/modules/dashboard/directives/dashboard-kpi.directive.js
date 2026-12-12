(function() {
  'use strict';
  angular.module('creditCardDashboard').directive('dashboardKpi', dashboardKpi);
  function dashboardKpi() {
    return {
      restrict: 'E',
      scope: {
        title: '=',
        value: '=',
        format: '='
      },
      template: '<div class="kpi-card"><h4>{{title}}</h4><div class="kpi-value">{{formattedValue}}</div></div>',
      link: function(scope) {
        scope.$watch('value', function(newVal) {
          if (scope.format === 'currency') {
            scope.formattedValue = '$' + (newVal || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
          } else {
            scope.formattedValue = newVal || 0;
          }
        });
      }
    };
  }
})();