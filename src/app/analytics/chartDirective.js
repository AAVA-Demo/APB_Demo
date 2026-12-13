(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', [function() {
      return {
        restrict: 'A',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        link: function(scope, element, attrs) {
          let chart = null;
          
          function renderChart() {
            if (!scope.chartData) return;
            
            const ctx = element[0].getContext('2d');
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
                },
                scales: scope.chartType === 'line' ? {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                } : {}
              }
            });
          }
          
          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              renderChart();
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