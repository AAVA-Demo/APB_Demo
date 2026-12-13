(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          labels: '=',
          type: '@'
        },
        template: '<canvas id="chart" class="chart chart-{{type}}"></canvas>',
        link: function(scope, element, attrs) {
          scope.$watchGroup(['data', 'labels'], function() {
            if (scope.data && scope.labels) {
              const ctx = element.find('canvas')[0].getContext('2d');
              new Chart(ctx, {
                type: scope.type || 'pie',
                data: {
                  labels: scope.labels,
                  datasets: [{ data: scope.data, backgroundColor: ['#3498db', '#e74c3c', '#f39c12', '#2ecc71', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6'] }]
                },
                options: { responsive: true }
              });
            }
          });
        }
      };
    }]);
})();