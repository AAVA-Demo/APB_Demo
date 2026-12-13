(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '<',
          onClick: '&'
        },
        template: '<div class="chart-container">' +
                  '<h3>Category-wise Spending</h3>' +
                  '<canvas id="categoryPieChart" class="chart chart-pie" chart-data="chartData.data" chart-labels="chartData.labels" chart-colors="chartData.colors" chart-options="options" chart-click="handleClick"></canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.options = {
            responsive: true,
            maintainAspectRatio: true,
            legend: {
              display: true,
              position: 'right'
            }
          };
          scope.handleClick = function(points, evt) {
            if (scope.onClick) {
              scope.onClick({ points: points, evt: evt });
            }
          };
        }
      };
    }]);
})();