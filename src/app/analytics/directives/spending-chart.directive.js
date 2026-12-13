(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          categoryData: '='
        },
        template: '<div class="chart-container">' +
                  '  <h4>Category-wise Spending</h4>' +
                  '  <canvas id="spending-bar-chart" class="chart chart-bar" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>' +
                  '</div>',
        link: function(scope) {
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

          scope.$watch('categoryData', function(newData) {
            if (newData && newData.length > 0) {
              scope.chartLabels = newData.map(d => d.category);
              scope.chartData = [newData.map(d => d.amount)];
            }
          });
        }
      };
    }]);
})();