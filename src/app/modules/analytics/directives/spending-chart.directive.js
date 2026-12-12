(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartOptions: '=?'
        },
        template: '<canvas id="{{chartId}}"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          
          function renderChart() {
            if (!scope.chartData || !scope.chartData.labels) {
              return;
            }
            var canvas = element.find('canvas')[0];
            if (!canvas) {
              return;
            }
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
          
          scope.$watch('chartData', function(newVal, oldVal) {
            if (newVal) {
              setTimeout(renderChart, 100);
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