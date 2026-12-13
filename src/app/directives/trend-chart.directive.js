(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('trendChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas>',
        link: function(scope) {
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              scope.chartLabels = newData.map(function(item) { return item.month; });
              scope.chartData = [newData.map(function(item) { return item.totalSpend; })];
              scope.chartSeries = ['Total Spend'];
              scope.chartOptions = {
                responsive: true,
                maintainAspectRatio: true,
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
                      return 'Total Spend: $' + tooltipItem.yLabel.toFixed(2);
                    }
                  }
                }
              };
            }
          });
        }
      };
    }]);
})();