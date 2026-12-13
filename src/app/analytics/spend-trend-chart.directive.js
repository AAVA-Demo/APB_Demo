(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendTrendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="spendTrendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions" chart-series="chartSeries"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartSeries = ['Monthly Spend'];
          scope.chartOptions = {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  callback: function(value) {
                    return '₹' + value.toLocaleString();
                  }
                }
              }]
            },
            tooltips: {
              callbacks: {
                label: function(tooltipItem) {
                  return 'Spend: ₹' + tooltipItem.yLabel.toLocaleString();
                }
              }
            }
          };
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              scope.chartLabels = newData.map(function(d) { return d.month; });
              scope.chartData = [newData.map(function(d) { return d.totalSpend; })];
            }
          });
        }
      };
    }]);
})();