(function() {
  'use strict';
  angular.module('analyticsModule').directive('chartCanvas', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartOptions: '='
      },
      template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
        let chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.labels && newData.datasets) {
            $timeout(function() {
              const canvas = document.getElementById(scope.canvasId);
              if (canvas) {
                const ctx = canvas.getContext('2d');
                if (chart) {
                  chart.destroy();
                }
                chart = new Chart(ctx, {
                  type: scope.chartType || 'line',
                  data: newData,
                  options: scope.chartOptions || {responsive: true, maintainAspectRatio: true}
                });
              }
            }, 50);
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