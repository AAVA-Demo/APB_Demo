(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('trendLineChart', [function() {
      return {
        restrict: 'E',
        scope: {
          trendData: '='
        },
        template: '<div class="chart-container">' +
                  '  <h4>Monthly Spend Trends</h4>' +
                  '  <canvas id="trend-line-chart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas>' +
                  '</div>',
        link: function(scope) {
          scope.chartSeries = ['Monthly Spending'];
          scope.chartOptions = {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true
                }
              }]
            }
          };

          scope.$watch('trendData', function(newData) {
            if (newData && newData.length > 0) {
              scope.chartLabels = newData.map(d => d.month);
              scope.chartData = [newData.map(d => d.amount)];
            }
          });
        }
      };
    }]);
})();