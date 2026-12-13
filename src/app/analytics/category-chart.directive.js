(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          });
          function renderChart(data) {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chart) chart.destroy();
            const labels = data.map(function(d) { return d.category; });
            const amounts = data.map(function(d) { return d.totalAmount; });
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: amounts,
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: { position: 'bottom' },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, chartData) {
                      const label = chartData.labels[tooltipItem.index];
                      const value = chartData.datasets[0].data[tooltipItem.index];
                      return label + ': $' + value.toFixed(2);
                    }
                  }
                }
              }
            });
          }
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();