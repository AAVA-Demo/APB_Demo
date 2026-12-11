(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartData', ['$timeout', function($timeout) {
      return {
        restrict: 'A',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData) {
              $timeout(function() {
                if (chart) {
                  chart.destroy();
                }
                var ctx = element[0].getContext('2d');
                chart = new Chart(ctx, {
                  type: scope.chartType || 'bar',
                  data: newData,
                  options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    legend: {
                      display: scope.chartType === 'pie' || scope.chartType === 'doughnut'
                    }
                  }
                });
              }, 100);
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