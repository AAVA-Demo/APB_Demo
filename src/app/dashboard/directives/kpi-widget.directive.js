(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiWidget', ['$filter', kpiWidget]);

  function kpiWidget($filter) {
    return {
      restrict: 'E',
      scope: {
        title: '@',
        value: '=',
        format: '@'
      },
      template: '<div class="kpi-widget panel panel-default">' +
                '  <div class="panel-heading"><h4>{{title}}</h4></div>' +
                '  <div class="panel-body">' +
                '    <h2 class="kpi-value">{{formattedValue}}</h2>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.$watch('value', function(newVal) {
          if (scope.format === 'currency') {
            scope.formattedValue = $filter('currency')(newVal, '$');
          } else {
            scope.formattedValue = newVal;
          }
        });
      }
    };
  }
})();