(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartOptions: '='
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              $timeout(function() {
                var ctx = document.getElementById(scope.chartId);
                if (ctx) {
                  if (chart) {
                    chart.destroy();
                  }
                  chart = new Chart(ctx, {
                    type: scope.chartType || 'line',
                    data: scope.chartData,
                    options: scope.chartOptions || {responsive: true, maintainAspectRatio: true}
                  });
                }
              }, 100);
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