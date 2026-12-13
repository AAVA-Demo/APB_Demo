(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartType: '@',
          chartData: '=',
          chartOptions: '='
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              renderChart();
            }
          }, true);
          function renderChart() {
            var canvas = element.find('canvas')[0];
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            var defaultOptions = {
              responsive: true,
              maintainAspectRatio: true,
              legend: {
                display: true,
                position: 'bottom'
              }
            };
            var options = angular.extend({}, defaultOptions, scope.chartOptions || {});
            chart = new Chart(ctx, {
              type: scope.chartType || 'pie',
              data: scope.chartData,
              options: options
            });
          }
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();