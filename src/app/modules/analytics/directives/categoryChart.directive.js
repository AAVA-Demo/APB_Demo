(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<div class="chart-container">' +
                  '<canvas id="{{chartId}}" class="chart chart-{{chartType}}" ' +
                  'chart-data="chartData.data" chart-labels="chartData.labels" ' +
                  'chart-colors="chartData.colors" chart-options="chartData.options">' +
                  '</canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        }
      };
    }]);
})();