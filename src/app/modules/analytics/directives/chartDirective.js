(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('chartCanvas', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartOptions: '='
        },
        template: '<canvas></canvas>',
        link: function(scope, element, attrs) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              $timeout(function() {
                if (chart) {
                  chart.destroy();
                }
                chart = new Chart(ctx, {
                  type: scope.chartType || 'bar',
                  data: newData,
                  options: scope.chartOptions || { responsive: true, maintainAspectRatio: true }
                });
              }, 100);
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