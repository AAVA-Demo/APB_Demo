(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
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
            if (newData && newData.monthlyTrends) {
              renderChart(newData.monthlyTrends);
            }
          }, true);
          function renderChart(trendData) {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            const labels = trendData.map(function(t) { return t.month; });
            const data = trendData.map(function(t) { return t.totalSpend; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: data,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true,
                  tension: 0.4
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
                        return '$' + value.toFixed(0);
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