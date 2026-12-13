(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('VisualizationService', function() {
    this.prepareChartData = function(data, chartType) {
      if (chartType === 'pie') {
        return {
          labels: data.map(function(item) { return item.category; }),
          datasets: [{
            data: data.map(function(item) { return item.totalSpend; }),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
          }]
        };
      } else if (chartType === 'line') {
        return {
          labels: data.map(function(item) { return item.month; }),
          datasets: [{
            label: 'Monthly Spend',
            data: data.map(function(item) { return item.totalSpend; }),
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      }
      return null;
    };
  });
})();