(function() {
  'use strict';
  angular.module('analyticsModule').directive('chartDirective', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<canvas id="chart-{{$id}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        var ctx = element.find('canvas')[0].getContext('2d');
        scope.$watch('data', function(newData) {
          if (newData && ctx) {
            new Chart(ctx, {
              type: scope.type || 'line',
              data: newData,
              options: { responsive: true, maintainAspectRatio: true }
            });
          }
        });
      }
    };
  }]);
})();