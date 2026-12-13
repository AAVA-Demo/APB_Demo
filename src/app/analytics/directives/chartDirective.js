(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<canvas id="categoryChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          function renderChart() {
            if (!scope.chartData || scope.chartData.length === 0) return;
            var ctx = element.find('canvas')[0];
            if (!ctx) return;
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: scope.chartData.map(function(c) { return c.category; }),
                datasets: [{
                  data: scope.chartData.map(function(c) { return c.totalAmount; }),
                  backgroundColor: scope.chartData.map(function(c) { return c.color; })
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  position: 'right'
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      var label = data.labels[tooltipItem.index] || '';
                      var value = data.datasets[0].data[tooltipItem.index];
                      var percentage = scope.chartData[tooltipItem.index].percentage;
                      return label + ': $' + value.toFixed(2) + ' (' + percentage.toFixed(1) + '%)';
                    }
                  }
                }
              }
            });
          }
          scope.$watch('chartData', function(newVal, oldVal) {
            if (newVal) {
              renderChart();
            }
          }, true);
          scope.$on('categoryDataUpdated', function(event, data) {
            scope.chartData = data;
            renderChart();
          });
        }
      };
    }]);
})();