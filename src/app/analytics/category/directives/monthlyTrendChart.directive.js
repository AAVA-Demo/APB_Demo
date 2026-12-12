(function() {
  'use strict';
  angular.module('analytics.categoryModule')
    .directive('monthlyTrendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          trendData: '='
        },
        template: '<div class="chart-container"><h4>Monthly Spend Trends</h4><canvas id="trendChart" class="trend-chart"></canvas></div>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('trendData', function(newData) {
            if (newData && newData.length > 0) {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: newData.map(function(item) { return item.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: newData.map(function(item) { return item.totalSpend; }),
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true,
                    tension: 0.4
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    title: { display: false }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        callback: function(value) {
                          return '₹' + value.toLocaleString();
                        }
                      }
                    }
                  }
                }
              });
            }
          });
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();