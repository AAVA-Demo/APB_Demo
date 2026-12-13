(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('chartDirective', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="myChart" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        let chart = null;
        const canvas = element.find('canvas')[0];
        const ctx = canvas.getContext('2d');
        scope.$watch('chartData', function(newData) {
          if (newData) {
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: scope.chartType || 'pie',
              data: newData,
              options: {
                responsive: true,
                maintainAspectRatio: true
              }
            });
          }
        });
      }
    };
  });
})();