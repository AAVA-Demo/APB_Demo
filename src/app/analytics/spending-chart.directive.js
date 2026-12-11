(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="chart-{{ $id }}" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          const renderChart = function() {
            if (!scope.chartData || scope.chartData.length === 0) return;
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            let chartConfig = {};
            if (scope.chartType === 'line') {
              chartConfig = {
                type: 'line',
                data: {
                  labels: scope.chartData.map(function(d) { return d.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: scope.chartData.map(function(d) { return d.totalSpend; }),
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: { beginAtZero: true }
                    }]
                  }
                }
              };
            } else if (scope.chartType === 'pie') {
              chartConfig = {
                type: 'pie',
                data: {
                  labels: scope.chartData.map(function(d) { return d.category; }),
                  datasets: [{
                    data: scope.chartData.map(function(d) { return d.totalSpend; }),
                    backgroundColor: [
                      'rgba(255, 99, 132, 0.6)',
                      'rgba(54, 162, 235, 0.6)',
                      'rgba(255, 206, 86, 0.6)',
                      'rgba(75, 192, 192, 0.6)',
                      'rgba(153, 102, 255, 0.6)',
                      'rgba(255, 159, 64, 0.6)',
                      'rgba(199, 199, 199, 0.6)',
                      'rgba(83, 102, 255, 0.6)',
                      'rgba(255, 99, 255, 0.6)'
                    ]
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              };
            }
            chart = new Chart(ctx, chartConfig);
          };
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