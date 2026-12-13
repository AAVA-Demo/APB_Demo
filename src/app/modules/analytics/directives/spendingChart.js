(function() {
  'use strict';
  angular.module('analyticsModule').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        scope.$watch('chartData', function(newData) {
          if (!newData) return;
          setTimeout(function() {
            var ctx = document.getElementById(scope.chartId);
            if (ctx && window.Chart) {
              new Chart(ctx, {
                type: scope.chartType || 'line',
                data: newData,
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  legend: {display: scope.chartType === 'pie'}
                }
              });
            }
          }, 100);
        });
      }
    };
  }]);
})();