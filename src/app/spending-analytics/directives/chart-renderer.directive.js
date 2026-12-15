(function() {
  'use strict';
  angular.module('spendingAnalytics').directive('chartRenderer', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas></canvas>',
      link: function(scope, element) {
        scope.$watch('chartData', function(newData) {
          if (newData) {
            var ctx = element.find('canvas')[0].getContext('2d');
            new Chart(ctx, {
              type: scope.chartType || 'bar',
              data: newData,
              options: { responsive: true, maintainAspectRatio: true }
            });
          }
        });
      }
    };
  }]);
})();