(function() {
  'use strict';
  angular.module('creditCardApp').service('VisualizationService', ['DataAggregationService', function(DataAggregationService) {
    var self = this;
    self.generateChartConfig = function(aggregatedData, chartType) {
      var labels = aggregatedData.map(function(item) { return item.category; });
      var data = aggregatedData.map(function(item) { return item.totalAmount; });
      var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
      return {
        chartType: chartType || 'bar',
        labels: labels,
        datasets: [{
          label: 'Spending by Category',
          data: data,
          backgroundColor: colors.slice(0, data.length)
        }],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: { display: true },
          scales: chartType === 'bar' ? {
            yAxes: [{ ticks: { beginAtZero: true } }]
          } : {}
        }
      };
    };
  }]);
})();