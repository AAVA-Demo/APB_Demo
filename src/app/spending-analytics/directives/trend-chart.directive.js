(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .directive('trendChart', ['AnalyticsService', function(AnalyticsService) {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          });
          function renderChart(data) {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: data.map(function(d) { return d.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: data.map(function(d) { return d.totalSpend; }),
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
                      beginAtZero: true,
                      callback: function(value) {
                        return '$' + value.toFixed(2);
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
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();