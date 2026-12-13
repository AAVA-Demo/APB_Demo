(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('trendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<canvas id="trendChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          
          scope.$on('renderCharts', function(event, data) {
            if (data.trend) {
              scope.chartData = data.trend;
              scope.renderChart();
            }
          });
          
          scope.renderChart = function() {
            if (chart) {
              chart.destroy();
            }
            
            if (!scope.chartData || !scope.chartData.labels) return;
            
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: scope.chartData.labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: scope.chartData.data,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true,
                  tension: 0.4
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true,
                      callback: function(value) {
                        return '₹' + value.toLocaleString();
                      }
                    }
                  }]
                },
                legend: {
                  display: true,
                  position: 'top'
                },
                title: {
                  display: true,
                  text: 'Monthly Spend Trend (Last 12 Months)'
                }
              }
            });
          };
          
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();