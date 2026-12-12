(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '='
        },
        template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chartInstance = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              $timeout(function() {
                var ctx = document.getElementById(scope.chartId);
                if (ctx) {
                  if (chartInstance) {
                    chartInstance.destroy();
                  }
                  chartInstance = new Chart(ctx.getContext('2d'), {
                    type: scope.chartType,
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
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();