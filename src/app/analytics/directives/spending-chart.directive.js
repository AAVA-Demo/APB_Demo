(function() {
  'use strict';
  angular.module('analyticsModule').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (!newData) return;
          $timeout(function() {
            var ctx = document.getElementById(scope.chartId);
            if (!ctx) return;
            if (chart) chart.destroy();
            chart = new Chart(ctx.getContext('2d'), {
              type: scope.chartType || 'pie',
              data: newData,
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: { position: 'bottom' }
              }
            });
          }, 100);
        });
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();