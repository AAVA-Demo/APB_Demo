(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', ['chartService', function(chartService) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartId: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element) {
        let chartInstance = null;
        scope.$watch('chartData', function(newData) {
          if (newData) {
            if (chartInstance) {
              chartService.destroyChart(chartInstance);
            }
            chartInstance = chartService.renderChart(scope.chartId, scope.chartType, newData, {
              responsive: true,
              maintainAspectRatio: true,
              onClick: function(evt, items) {
                if (items.length > 0) {
                  const index = items[0]._index;
                  console.log('Drill-down for:', newData.labels[index]);
                }
              }
            });
          }
        });
        scope.$on('$destroy', function() {
          if (chartInstance) {
            chartService.destroyChart(chartInstance);
          }
        });
      }
    };
  }]);
})();