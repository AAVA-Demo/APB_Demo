(function() {
  'use strict';
  angular.module('creditCardApp').service('VisualizationService', [function() {
    this.prepareCategoryChartData = function(categorySpending) {
      var labels = [];
      var data = [];
      var colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6'];
      categorySpending.forEach(function(cat) {
        if (cat.totalSpend > 0) {
          labels.push(cat.category);
          data.push(cat.totalSpend);
        }
      });
      return {
        labels: labels,
        data: [data],
        colors: [colors.slice(0, labels.length)],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: { display: true, position: 'right' }
        }
      };
    };
    this.prepareTrendChartData = function(monthlyTrends) {
      var labels = monthlyTrends.map(function(t) { return t.month; });
      var data = monthlyTrends.map(function(t) { return t.totalSpend; });
      return {
        labels: labels,
        data: [data],
        series: ['Monthly Spend'],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            yAxes: [{ ticks: { beginAtZero: true } }]
          }
        }
      };
    };
  }]);
})();