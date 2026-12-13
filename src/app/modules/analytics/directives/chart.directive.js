(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartLabels: '=',
          chartOptions: '='
        },
        template: '<canvas id="analyticsChart" width="400" height="200"></canvas>',
        link: function(scope, element) {
          let chartInstance = null;
          function renderChart() {
            if (chartInstance) {
              chartInstance.destroy();
            }
            $timeout(function() {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              const type = scope.chartType || 'bar';
              const config = {
                type: type,
                data: {
                  labels: scope.chartLabels || [],
                  datasets: [{
                    data: scope.chartData || [],
                    backgroundColor: [
                      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
                      '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                    ]
                  }]
                },
                options: scope.chartOptions || {
                  responsive: true,
                  maintainAspectRatio: true,
                  legend: { display: type === 'pie' || type === 'doughnut' }
                }
              };
              chartInstance = new Chart(ctx, config);
            }, 100);
          }
          scope.$watchGroup(['chartData', 'chartLabels'], function(newVals) {
            if (newVals[0] && newVals[0].length > 0) {
              renderChart();
            }
          });
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();