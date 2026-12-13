(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('trendChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<div><canvas id="trendChart" class="chart chart-line" chart-data="chartData" chart-labels="chartLabels" chart-series="chartSeries" chart-options="chartOptions"></canvas></div>',
      link: function(scope) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            scope.chartLabels = newData.map(function(d) { return d.month; });
            scope.chartData = [newData.map(function(d) { return d.totalSpend; })];
            scope.chartSeries = ['Monthly Spend'];
          }
        });
        scope.chartOptions = {
          responsive: true,
          maintainAspectRatio: true,
          scales: {
            yAxes: [{
              ticks: {beginAtZero: true}
            }]
          }
        };
      }
    };
  }]);
})();