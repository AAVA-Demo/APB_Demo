(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '='
      },
      template: '<canvas class="chart chart-pie" chart-data="chartData.datasets[0].data" chart-labels="chartData.labels" chart-colors="chartData.datasets[0].backgroundColor"></canvas>'
    };
  });
})();