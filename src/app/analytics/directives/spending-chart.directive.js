(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', ['ChartConfigFactory', '$window', function(ChartConfigFactory, $window) {
      return {
        restrict: 'E',
        scope: {
          chartType: '@',
          chartData: '=',
          chartLabel: '@'
        },
        template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
        link: function(scope, element) {
          scope.canvasId = 'chart_' + Math.random().toString(36).substring(7);
          var chart = null;
          function renderChart() {
            if (!scope.chartData) return;
            var canvas = element.find('canvas')[0];
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            var config;
            if (scope.chartType === 'line') {
              var labels = scope.chartData.map(function(d) { return d.month; });
              var data = scope.chartData.map(function(d) { return d.totalSpend; });
              config = ChartConfigFactory.getLineChartConfig(labels, data, scope.chartLabel || 'Monthly Spend');
            } else if (scope.chartType === 'pie') {
              var labels = scope.chartData.map(function(d) { return d.category; });
              var data = scope.chartData.map(function(d) { return d.totalAmount; });
              config = ChartConfigFactory.getPieChartConfig(labels, data);
            }
            if (config) {
              chart = new Chart(ctx, config);
            }
          }
          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              setTimeout(renderChart, 100);
            }
          }, true);
          angular.element($window).on('resize', function() {
            if (chart) {
              chart.resize();
            }
          });
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();