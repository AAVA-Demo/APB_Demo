(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('ccChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartLabels: '='
        },
        template: '<canvas></canvas>',
        link: function(scope, element, attrs) {
          var canvas = element.find('canvas')[0];
          var chart = null;
          function renderChart() {
            if (chart) {
              chart.destroy();
            }
            if (!scope.chartData || !scope.chartLabels) {
              return;
            }
            var ctx = canvas.getContext('2d');
            chart = new Chart(ctx, {
              type: scope.chartType || 'line',
              data: {
                labels: scope.chartLabels,
                datasets: [{
                  label: 'Spending',
                  data: scope.chartData,
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  borderColor: 'rgba(54, 162, 235, 1)',
                  borderWidth: 2
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                }
              }
            });
          }
          scope.$watchGroup(['chartData', 'chartLabels'], function(newVals) {
            if (newVals[0] && newVals[1]) {
              $timeout(renderChart, 100);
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