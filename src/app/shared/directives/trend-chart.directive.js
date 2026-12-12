(function() {
  'use strict';
  angular.module('creditCardApp').directive('trendChart', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '='
      },
      template: '<canvas class="chart chart-line" chart-data="chartData.datasets[0].data" chart-labels="chartData.labels" chart-series="[chartData.datasets[0].label]" chart-options="{responsive: true}"></canvas>'
    };
  });
})();