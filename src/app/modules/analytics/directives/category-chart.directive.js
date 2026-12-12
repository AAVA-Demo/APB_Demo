(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<canvas id="categoryChartCanvas" width="400" height="200"></canvas>',
        link: function(scope, element) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'pie',
                data: newData,
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  legend: {
                    position: 'bottom'
                  },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem, data) {
                        var label = data.labels[tooltipItem.index] || '';
                        var value = data.datasets[0].data[tooltipItem.index];
                        return label + ': $' + value.toFixed(0);
                      }
                    }
                  }
                }
              });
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