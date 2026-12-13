(function() {
  'use strict';
  angular.module('analyticsModule').directive('spendChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartType: '@',
        chartLabels: '=',
        chartData: '=',
        chartOptions: '='
      },
      template: '<canvas class="chart chart-{{chartType}}" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>'
    };
  }]);
})();