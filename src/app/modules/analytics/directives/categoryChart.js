(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryChart', ['chartRenderService', function(chartRenderService) {
      return {
        restrict: 'E',
        scope: {
          categoryData: '='
        },
        template: '<div class="chart-container">' +
                  '  <canvas id="categoryChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('categoryData', function(newVal) {
            if (newVal && newVal.length > 0) {
              const chartConfig = chartRenderService.prepareCategoryChartData(newVal);
              scope.chartLabels = chartConfig.labels;
              scope.chartData = chartConfig.data;
              scope.chartOptions = chartConfig.options;
            }
          });
        }
      };
    }]);
})();