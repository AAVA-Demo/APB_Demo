(function() {
  'use strict';
  angular.module('analyticsModule').directive('cardSpendChart', ['AnalyticsService', function(AnalyticsService) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="cardSpendChart" class="chart chart-bar" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas>',
      link: function(scope) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            scope.chartLabels = newData.map(function(item) { return item.cardName; });
            scope.chartData = [newData.map(function(item) { return item.totalSpend; })];
            scope.chartSeries = ['Card Spend'];
            scope.chartOptions = {
              responsive: true,
              maintainAspectRatio: true,
              scales: {
                yAxes: [{
                  ticks: { beginAtZero: true }
                }]
              }
            };
          }
        });
      }
    };
  }]);
})();