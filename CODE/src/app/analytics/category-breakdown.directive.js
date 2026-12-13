(function() {
  'use strict';
  angular.module('app.analytics').directive('categoryBreakdown', ['VisualizationService', function(VisualizationService) {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas id="categoryChart"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            var config = VisualizationService.generateChartConfig(newData, 'pie');
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(canvas, {
              type: 'pie',
              data: {
                labels: config.labels,
                datasets: config.datasets
              },
              options: config.options
            });
          }
        });
      }
    };
  }]);
})();