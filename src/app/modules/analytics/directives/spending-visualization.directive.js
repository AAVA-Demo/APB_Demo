(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .directive('spendingVisualization', [function() {
      return {
        restrict: 'E',
        scope: {
          analytics: '='
        },
        template: '<div class="chart-container"><canvas id="trendChart" width="400" height="200"></canvas></div>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('analytics', function(newVal) {
            if (newVal && newVal.monthlyTrend) {
              renderChart(newVal.monthlyTrend);
            }
          }, true);
          function renderChart(monthlyTrend) {
            var ctx = element.find('#trendChart')[0];
            if (!ctx) return;
            if (chart) chart.destroy();
            var labels = monthlyTrend.map(function(trend) { return trend.month; });
            var data = monthlyTrend.map(function(trend) { return trend.amount; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend Trend',
                  data: data,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                scales: {
                  yAxes: [{ ticks: { beginAtZero: true } }]
                }
              }
            });
          }
        }
      };
    }]);
})();