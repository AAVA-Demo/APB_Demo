(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartType: '@',
          chartData: '=',
          chartId: '@'
        },
        template: '<canvas id="{{ chartId }}" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              renderChart();
            }
          }, true);
          function renderChart() {
            var ctx = document.getElementById(scope.chartId);
            if (!ctx) return;
            if (chart) {
              chart.destroy();
            }
            var config = getChartConfig();
            chart = new Chart(ctx, config);
          }
          function getChartConfig() {
            if (scope.chartType === 'pie') {
              return {
                type: 'pie',
                data: {
                  labels: scope.chartData.map(function(d) { return d.category; }),
                  datasets: [{
                    data: scope.chartData.map(function(d) { return d.amount; }),
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              };
            } else if (scope.chartType === 'line') {
              return {
                type: 'line',
                data: {
                  labels: scope.chartData.map(function(d) { return d.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: scope.chartData.map(function(d) { return d.totalSpend; }),
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
                  }]
                },
                options: {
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
            }
          }
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();