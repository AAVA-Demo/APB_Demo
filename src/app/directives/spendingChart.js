(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartLabels: '=',
        chartColors: '='
      },
      template: '<canvas id="spendingChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-colors="chartColors" chart-options="chartOptions"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartOptions = {
          responsive: true,
          maintainAspectRatio: true,
          legend: {
            display: true,
            position: 'bottom'
          },
          tooltips: {
            enabled: true,
            callbacks: {
              label: function(tooltipItem, data) {
                const label = data.labels[tooltipItem.index] || '';
                const value = data.datasets[0].data[tooltipItem.index] || 0;
                return label + ': $' + value.toFixed(2);
              }
            }
          }
        };
      }
    };
  }]);
})();