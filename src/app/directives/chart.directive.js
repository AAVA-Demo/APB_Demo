(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDisplay', ['$timeout', function($timeout) {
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
          let chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              $timeout(function() {
                const canvas = document.getElementById(scope.chartId);
                if (canvas) {
                  const ctx = canvas.getContext('2d');
                  if (chart) chart.destroy();
                  chart = new Chart(ctx, {
                    type: scope.chartType || 'bar',
                    data: newData,
                    options: scope.chartOptions || { responsive: true, maintainAspectRatio: true }
                  });
                }
              });
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();