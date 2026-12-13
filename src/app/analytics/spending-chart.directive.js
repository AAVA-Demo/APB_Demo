(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="chart-{{ chartId }}"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = Math.random().toString(36).substring(7);
          let chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              $timeout(function() {
                const canvas = element.find('canvas')[0];
                const ctx = canvas.getContext('2d');
                if (chart) {
                  chart.destroy();
                }
                chart = new Chart(ctx, {
                  type: scope.chartType || 'line',
                  data: newData,
                  options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    legend: {
                      display: scope.chartType === 'pie'
                    },
                    scales: scope.chartType !== 'pie' ? {
                      yAxes: [{
                        ticks: {
                          beginAtZero: true,
                          callback: function(value) {
                            return '$' + value.toFixed(0);
                          }
                        }
                      }]
                    } : {}
                  }
                });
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