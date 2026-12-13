(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartConfig: '='
        },
        template: '<canvas></canvas>',
        link: function(scope, element) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart = null;

          function renderChart() {
            if (chart) {
              chart.destroy();
            }
            if (scope.chartConfig && scope.chartConfig.type) {
              chart = new Chart(ctx, {
                type: scope.chartConfig.type,
                data: scope.chartConfig.data,
                options: scope.chartConfig.options
              });
            }
          }

          scope.$watch('chartConfig', function(newVal) {
            if (newVal) {
              renderChart();
            }
          }, true);

          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();