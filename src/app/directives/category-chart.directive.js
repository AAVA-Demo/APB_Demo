(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('chartData', function(newData) {
            if (!newData || newData.length === 0) return;
            const ctx = element.find('canvas')[0].getContext('2d');
            const labels = newData.map(item => item.category);
            const data = newData.map(item => item.totalAmount);
            const backgroundColors = [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
              '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
            ];
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: backgroundColors.slice(0, labels.length)
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  position: 'bottom'
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      const label = data.labels[tooltipItem.index];
                      const value = data.datasets[0].data[tooltipItem.index];
                      return label + ': $' + value.toFixed(2);
                    }
                  }
                }
              }
            });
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