(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          onCategoryClick: '='
        },
        template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
        link: function(scope, element, attrs) {
          let chartInstance = null;

          function renderChart() {
            if (!scope.chartData || scope.chartData.length === 0) return;

            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');

            if (chartInstance) {
              chartInstance.destroy();
            }

            const labels = scope.chartData.map(d => d.category);
            const data = scope.chartData.map(d => d.totalAmount);
            const backgroundColors = [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
              '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
            ];

            chartInstance = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: backgroundColors
                }]
              },
              options: {
                responsive: true,
                onClick: function(evt, item) {
                  if (item && item.length > 0 && scope.onCategoryClick) {
                    const index = item[0]._index;
                    const category = labels[index];
                    scope.$apply(function() {
                      scope.onCategoryClick(category);
                    });
                  }
                },
                legend: {
                  position: 'bottom'
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      const dataset = data.datasets[tooltipItem.datasetIndex];
                      const total = dataset.data.reduce((sum, val) => sum + val, 0);
                      const currentValue = dataset.data[tooltipItem.index];
                      const percentage = ((currentValue / total) * 100).toFixed(2);
                      return data.labels[tooltipItem.index] + ': $' + currentValue.toFixed(2) + ' (' + percentage + '%)';
                    }
                  }
                }
              }
            });
          }

          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              renderChart();
            }
          }, true);

          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();