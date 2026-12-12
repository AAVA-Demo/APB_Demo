(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartLabels: '='
      },
      template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        const ctx = element.find('canvas')[0].getContext('2d');
        let chart = null;
        const renderChart = function() {
          if (chart) {
            chart.destroy();
          }
          const chartType = scope.chartType || 'pie';
          chart = new Chart(ctx, {
            type: chartType,
            data: {
              labels: scope.chartLabels,
              datasets: [{
                label: 'Spending',
                data: scope.chartData,
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false
            }
          });
        };
        scope.$watch('chartData', function(newVal) {
          if (newVal && newVal.length > 0) {
            renderChart();
          }
        }, true);
        scope.$on('filterChanged', function(event, data) {
          renderChart();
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