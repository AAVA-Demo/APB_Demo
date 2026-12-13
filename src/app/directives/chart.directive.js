(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '='
        },
        template: '<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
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
                    type: scope.chartType || 'bar',
                    data: scope.chartData,
                    options: {
                      responsive: true,
                      maintainAspectRatio: true,
                      legend: {
                        display: true,
                        position: 'bottom'
                      }
                    }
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