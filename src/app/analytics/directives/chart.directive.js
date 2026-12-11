(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('chartDirective', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartOptions: '=',
        onChartClick: '&'
      },
      template: '<canvas id="{{chartId}}"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        var canvas = null;
        scope.$watch('chartData', function(newData) {
          if (newData) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          if (!canvas) {
            canvas = element.find('canvas')[0];
          }
          if (chart) {
            chart.destroy();
          }
          var ctx = canvas.getContext('2d');
          var config = {
            type: scope.chartType || 'bar',
            data: data,
            options: scope.chartOptions || {
              responsive: true,
              maintainAspectRatio: true,
              onClick: function(evt, items) {
                if (items.length > 0 && scope.onChartClick) {
                  scope.onChartClick({ item: items[0] });
                }
              }
            }
          };
          chart = new Chart(ctx, config);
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