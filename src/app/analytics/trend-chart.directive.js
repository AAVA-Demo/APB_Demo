(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('trendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="200"></canvas>',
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
            const labels = data.map(function(d) { return d.month; });
            const amounts = data.map(function(d) { return d.totalSpend; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: amounts,
                  borderColor: '#007bff',
                  backgroundColor: 'rgba(0, 123, 255, 0.1)',
                  fill: true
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
                        return '$' + value.toLocaleString();
                      }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: $' + tooltipItem.yLabel.toFixed(2);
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