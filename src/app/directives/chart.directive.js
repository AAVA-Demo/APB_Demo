(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartOptions: '='
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
          let chartInstance = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              renderChart(newData);
            }
          }, true);
          function renderChart(data) {
            const canvas = element.find('canvas')[0];
            const ctx = canvas.getContext('2d');
            if (chartInstance) {
              chartInstance.destroy();
            }
            const chartConfig = {
              type: scope.chartType || 'bar',
              data: data,
              options: scope.chartOptions || {
                responsive: true,
                maintainAspectRatio: true
              }
            };
            chartInstance = new Chart(ctx, chartConfig);
          }
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();