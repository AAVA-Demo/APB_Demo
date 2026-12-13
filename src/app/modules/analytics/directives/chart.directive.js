(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartCanvas', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{canvasId}}" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart_' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              renderChart(newData);
            }
          }, true);

          function renderChart(data) {
            var canvas = element.find('canvas')[0];
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: scope.chartType || 'pie',
              data: data,
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  display: true,
                  position: 'bottom'
                },
                tooltips: {
                  enabled: true,
                  callbacks: {
                    label: function(tooltipItem, data) {
                      var label = data.labels[tooltipItem.index] || '';
                      var value = data.datasets[0].data[tooltipItem.index] || 0;
                      return label + ': $' + value.toFixed(2);
                    }
                  }
                }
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
    }]);
})();