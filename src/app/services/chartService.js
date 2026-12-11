(function() {
  'use strict';
  angular.module('creditCardApp').service('chartService', [function() {
    this.renderChart = function(canvasId, chartType, data, options) {
      const ctx = document.getElementById(canvasId).getContext('2d');
      return new Chart(ctx, {
        type: chartType,
        data: data,
        options: options || {}
      });
    };
    this.updateChart = function(chartInstance, newData) {
      if (chartInstance) {
        chartInstance.data = newData;
        chartInstance.update();
      }
    };
    this.destroyChart = function(chartInstance) {
      if (chartInstance) {
        chartInstance.destroy();
      }
    };
  }]);
})();