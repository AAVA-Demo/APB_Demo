(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('customChart', ['ChartConfigFactory', function(ChartConfigFactory) {
      return {
        restrict: 'E',
        scope: {
          chartType: '@',
          chartLabels: '=',
          chartData: '=',
          chartSeries: '=',
          chartOptions: '='
        },
        template: '<canvas id="{{chartId}}" class="chart chart-{{chartType}}" ' +
                  'chart-data="chartData" chart-labels="chartLabels" ' +
                  'chart-series="chartSeries" chart-options="chartOptions">' +
                  '</canvas>',
        link: function(scope) {
          scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        }
      };
    }]);
})();