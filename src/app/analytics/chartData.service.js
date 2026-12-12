(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('ChartDataService', function() {
      const categoryColors = {
        'Food & Dining': '#FF6384',
        'Fuel': '#36A2EB',
        'Shopping': '#FFCE56',
        'Travel': '#4BC0C0',
        'Entertainment': '#9966FF',
        'Utilities': '#FF9F40',
        'Healthcare': '#FF6384',
        'Education': '#C9CBCF',
        'Miscellaneous': '#4BC0C0'
      };
      this.prepareChartData = function(categoryBreakdown) {
        if (!categoryBreakdown || !Array.isArray(categoryBreakdown)) {
          return null;
        }
        const labels = [];
        const data = [];
        const backgroundColor = [];
        categoryBreakdown.forEach(function(item) {
          labels.push(item.category);
          data.push(item.totalAmount);
          backgroundColor.push(categoryColors[item.category] || '#CCCCCC');
        });
        return {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: backgroundColor,
            borderWidth: 1
          }]
        };
      };
      this.prepareLineChartData = function(trends) {
        if (!trends || !Array.isArray(trends)) {
          return null;
        }
        const labels = trends.map(function(t) { return t.month; });
        const data = trends.map(function(t) { return t.amount; });
        return {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend',
            data: data,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      };
    });
})();