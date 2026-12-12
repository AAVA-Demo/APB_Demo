(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('chartDirective', chartDirective);
  chartDirective.$inject = ['$window'];
  function chartDirective($window) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartOptions: '='
      },
      template: '<canvas id="{{chartId}}"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newVal) {
          if (newVal) {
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
          chart = new Chart(ctx, {
            type: scope.chartType || 'bar',
            data: scope.chartData,
            options: scope.chartOptions || {
              responsive: true,
              maintainAspectRatio: true
            }
          });
        }
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();