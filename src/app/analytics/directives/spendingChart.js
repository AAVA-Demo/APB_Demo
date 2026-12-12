(function() {
  'use strict';
  angular.module('creditCard.analytics').directive('spendingChart', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<div class="spending-chart"><canvas class="chart chart-bar" chart-data="chartData.data" chart-labels="chartData.labels" chart-series="chartData.series" chart-options="chartData.options"></canvas></div>'
    };
  });
})();