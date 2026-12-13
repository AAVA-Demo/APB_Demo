(function() {
  'use strict';
  angular.module('analyticsModule').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
      link: (scope, element) => {
        let chart = null;
        const canvas = element.find('canvas')[0];
        const ctx = canvas.getContext('2d');
        scope.$watch('chartData', (newData) => {
          if (newData && newData.labels && newData.labels.length > 0) {
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'pie',
              data: newData,
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: { position: 'bottom' }
              }
            });
          }
        }, true);
        scope.$on('$destroy', () => {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();