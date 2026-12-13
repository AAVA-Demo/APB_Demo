(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{chartId}}"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          scope.$watch('chartData', function(newData) {
            if (newData) {
              var ctx = document.getElementById(scope.chartId);
              if (ctx) {
                new Chart(ctx, {
                  type: scope.chartType || 'bar',
                  data: newData,
                  options: {
                    responsive: true,
                    maintainAspectRatio: false
                  }
                });
              }
            }
          });
        }
      };
    }]);
})();