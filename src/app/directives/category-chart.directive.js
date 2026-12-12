(function() {
  'use strict';
  angular.module('creditCardApp').directive('categoryChart', [function() {
    return {
      restrict: 'A',
      scope: {
        chartData: '='
      },
      link: function(scope, element, attrs) {
        let chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.labels && newData.datasets) {
            if (chart) {
              chart.destroy();
            }
            const ctx = element[0].getContext('2d');
            chart = new Chart(ctx, {
              type: 'pie',
              data: newData,
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: {
                  position: 'bottom'
                }
              }
            });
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