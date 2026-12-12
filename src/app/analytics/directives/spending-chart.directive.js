(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', ['$timeout', spendingChart]);
  function spendingChart($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        scope.$watch('data', function(newData) {
          if (newData) {
            $timeout(function() {
              var ctx = document.getElementById(scope.chartId);
              if (ctx) {
                new Chart(ctx, {
                  type: scope.type || 'pie',
                  data: newData,
                  options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    legend: { display: true, position: 'bottom' }
                  }
                });
              }
            }, 100);
          }
        });
      }
    };
  }
})();