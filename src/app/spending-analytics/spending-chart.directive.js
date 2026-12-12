(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', ['ChartConfigFactory', '$timeout', function(ChartConfigFactory, $timeout) {
    return {
      restrict: 'E',
      scope: {
        chartType: '@',
        chartData: '='
      },
      template: '<canvas id="{{canvasId}}" width="400" height="300"></canvas>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
        let chartInstance = null;
        const renderChart = function() {
          if (!scope.chartData || scope.chartData.length === 0) return;
          $timeout(function() {
            const canvas = document.getElementById(scope.canvasId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chartInstance) {
              chartInstance.destroy();
            }
            let config;
            if (scope.chartType === 'pie') {
              const labels = scope.chartData.map(function(d) { return d.categoryName; });
              const data = scope.chartData.map(function(d) { return d.totalAmount; });
              config = ChartConfigFactory.getPieConfig(labels, data);
            } else if (scope.chartType === 'line') {
              const labels = scope.chartData.map(function(d) { return d.monthYear; });
              const data = scope.chartData.map(function(d) { return d.totalAmount; });
              config = ChartConfigFactory.getLineConfig(labels, data);
            } else if (scope.chartType === 'bar') {
              const labels = scope.chartData.map(function(d) { return d.monthYear || d.categoryName; });
              const data = scope.chartData.map(function(d) { return d.totalAmount; });
              config = ChartConfigFactory.getBarConfig(labels, data);
            }
            if (config) {
              chartInstance = new Chart(ctx, config);
            }
          }, 100);
        };
        scope.$watch('chartData', function(newVal, oldVal) {
          if (newVal) {
            renderChart();
          }
        }, true);
        scope.$on('updateCharts', function(event, data) {
          renderChart();
        });
        scope.$on('$destroy', function() {
          if (chartInstance) {
            chartInstance.destroy();
          }
        });
      }
    };
  }]);
  spendingChart.$inject = ['ChartConfigFactory', '$timeout'];
})();