(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartTitle: '@'
        },
        template: '<div class="chart-container">' +
                  '  <h4>{{chartTitle}}</h4>' +
                  '  <canvas id="{{chartId}}" width="400" height="200"></canvas>' +
                  '</div>',
        link: function(scope, element) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          var colorPalette = [
            '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
            '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
          ];
          scope.$watch('chartData', function(newData) {
            if (newData && newData.labels && newData.data) {
              renderChart(newData);
            }
          });
          function renderChart(data) {
            var ctx = document.getElementById(scope.chartId);
            if (!ctx) {
              setTimeout(function() { renderChart(data); }, 100);
              return;
            }
            if (chart) {
              chart.destroy();
            }
            var chartConfig = {
              type: data.type || 'bar',
              data: {
                labels: data.labels,
                datasets: [{
                  label: scope.chartTitle,
                  data: data.data,
                  backgroundColor: data.type === 'line' ? 'rgba(54, 162, 235, 0.2)' : colorPalette,
                  borderColor: data.type === 'line' ? 'rgba(54, 162, 235, 1)' : colorPalette,
                  borderWidth: 1,
                  fill: data.type === 'line'
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  display: data.type === 'pie',
                  position: 'right'
                },
                scales: data.type !== 'pie' ? {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true,
                      callback: function(value) {
                        return '$' + value.toLocaleString();
                      }
                    }
                  }]
                } : undefined,
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, chartData) {
                      var label = chartData.labels[tooltipItem.index] || '';
                      var value = chartData.datasets[0].data[tooltipItem.index];
                      if (data.type === 'pie' && data.percentages) {
                        return label + ': $' + value.toLocaleString() + ' (' + data.percentages[tooltipItem.index] + '%)';
                      }
                      return label + ': $' + value.toLocaleString();
                    }
                  }
                }
              }
            };
            chart = new Chart(ctx, chartConfig);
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