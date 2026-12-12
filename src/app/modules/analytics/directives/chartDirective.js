(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartLabels: '=',
          chartOptions: '='
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              renderChart();
            }
          }, true);
          function renderChart() {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (scope.chartInstance) {
              scope.chartInstance.destroy();
            }
            const chartConfig = {
              type: scope.chartType || 'bar',
              data: {
                labels: scope.chartLabels,
                datasets: [{
                  label: 'Amount ($)',
                  data: scope.chartData,
                  backgroundColor: generateColors(scope.chartData.length),
                  borderColor: 'rgba(75, 192, 192, 1)',
                  borderWidth: 1
                }]
              },
              options: scope.chartOptions || {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                }
              }
            };
            scope.chartInstance = new Chart(ctx, chartConfig);
          }
          function generateColors(count) {
            const colors = [
              'rgba(255, 99, 132, 0.6)',
              'rgba(54, 162, 235, 0.6)',
              'rgba(255, 206, 86, 0.6)',
              'rgba(75, 192, 192, 0.6)',
              'rgba(153, 102, 255, 0.6)',
              'rgba(255, 159, 64, 0.6)',
              'rgba(199, 199, 199, 0.6)',
              'rgba(83, 102, 255, 0.6)',
              'rgba(255, 99, 255, 0.6)'
            ];
            return colors.slice(0, count);
          }
          scope.$on('$destroy', function() {
            if (scope.chartInstance) {
              scope.chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();