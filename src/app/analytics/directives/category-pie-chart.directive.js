(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('categoryPieChart', [function() {
      return {
        restrict: 'E',
        scope: {
          categoryData: '='
        },
        template: '<div class="chart-container">' +
                  '  <h4>Spending Distribution</h4>' +
                  '  <canvas id="category-pie-chart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>' +
                  '</div>',
        link: function(scope) {
          scope.chartOptions = {
            responsive: true,
            maintainAspectRatio: true,
            legend: {
              display: true,
              position: 'right'
            }
          };

          scope.$watch('categoryData', function(newData) {
            if (newData && newData.length > 0) {
              scope.chartLabels = newData.map(d => d.category);
              scope.chartData = newData.map(d => d.amount);
            }
          });
        }
      };
    }]);
})();