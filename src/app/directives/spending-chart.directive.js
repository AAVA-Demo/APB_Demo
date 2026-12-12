(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="monthlyTrendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions" chart-colors="chartColors"></canvas>',
        link: function(scope) {
          scope.chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  callback: function(value) { return '₹' + value.toLocaleString(); }
                }
              }]
            }
          };
          scope.chartColors = ['#007bff'];
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              scope.chartLabels = newData.map(function(d) { return d.month; });
              scope.chartData = [newData.map(function(d) { return d.totalSpend; })];
            }
          }, true);
        }
      };
    }]);
})();