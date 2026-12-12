(function() {
  'use strict';
  angular.module('dashboardModule').directive('kpiCard', [function() {
    return {
      restrict: 'E',
      scope: {
        label: '=',
        value: '=',
        icon: '=',
        format: '='
      },
      template: '<div class="kpi-card"><h3><span class="glyphicon" ng-class="icon"></span> {{label}}</h3><div class="value">{{formattedValue}}</div></div>',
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
  }]);
})();