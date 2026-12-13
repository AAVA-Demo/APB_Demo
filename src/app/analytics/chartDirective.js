(function() {
  'use strict';
  angular.module('analyticsModule').directive('ccChart', [function() {
    return {
      restrict: 'A',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      link: function(scope, element, attrs) {
        let chart = null;
        function renderChart() {
          if (chart) {
            chart.destroy();
          }
          if (scope.chartData && scope.chartType) {
            const ctx = element[0].getContext('2d');
            chart = new Chart(ctx, {
              type: scope.chartType,
              data: scope.chartData,
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: { display: true, position: 'bottom' }
              }
            });
          }
        }
        scope.$watch('chartData', function(newVal) {
          if (newVal) {
            renderChart();
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
})();