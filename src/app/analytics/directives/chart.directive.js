(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          onDrillDown: '&'
        },
        template: '<canvas id="{{ canvasId }}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          function renderChart() {
            if (!scope.chartData || !scope.chartData.labels || !scope.chartData.datasets) {
              return;
            }
            $timeout(function() {
              var canvas = document.getElementById(scope.canvasId);
              if (!canvas) return;
              var ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var config = {
                type: scope.chartType || 'bar',
                data: scope.chartData,
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  onClick: function(evt, items) {
                    if (items.length > 0 && scope.onDrillDown) {
                      var index = items[0]._index;
                      var label = scope.chartData.labels[index];
                      scope.$apply(function() {
                        scope.onDrillDown({category: label, index: index});
                      });
                    }
                  }
                }
              };
              chart = new Chart(ctx, config);
            }, 100);
          }
          scope.$watch('chartData', function(newVal, oldVal) {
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