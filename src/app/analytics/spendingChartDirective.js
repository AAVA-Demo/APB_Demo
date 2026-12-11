(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartLabels: '=',
        chartType: '@'
      },
      templateUrl: 'src/app/analytics/views/spending-chart.html',
      link: function(scope, element, attrs) {
        scope.chartOptions = {
          responsive: true,
          maintainAspectRatio: false,
          legend: {
            display: true,
            position: 'bottom'
          }
        };
        scope.$watchGroup(['chartData', 'chartLabels'], function(newVals) {
          if (newVals[0] && newVals[1]) {
            $timeout(function() {
              scope.renderChart = true;
            }, 100);
          }
        });
      }
    };
  }]);
})();