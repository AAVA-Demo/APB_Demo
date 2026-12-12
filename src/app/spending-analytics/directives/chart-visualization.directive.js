(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('chartVisualization', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          }, true);
          function renderChart(data) {
            var canvas = element.find('canvas')[0];
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            if (scope.chartType === 'line') {
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: data.map(function(d) { return d.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data.map(function(d) { return d.totalSpend; }),
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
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
              });
            } else if (scope.chartType === 'pie') {
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: data.map(function(d) { return d.category; }),
                  datasets: [{
                    data: data.map(function(d) { return d.totalSpend; }),
                    backgroundColor: [
                      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                      '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                    ]
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              });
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