(function() {
  'use strict';
  angular.module('analyticsModule').service('ChartDataService', [function() {
    this.prepareChartData = (categorySpending) => {
      const labels = categorySpending.map(cs => cs.category);
      const data = categorySpending.map(cs => cs.totalAmount);
      const backgroundColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
      return {
        labels: labels,
        datasets: [{
          label: 'Spending by Category',
          data: data,
          backgroundColor: backgroundColors.slice(0, labels.length)
        }]
      };
    };
  }]);
})();