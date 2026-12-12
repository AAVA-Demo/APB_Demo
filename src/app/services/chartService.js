(function() {
  'use strict';
  angular.module('creditCardApp').service('ChartService', ['CategoryFactory', function(CategoryFactory) {
    this.prepareChartData = function(transactions) {
      const categoryMap = CategoryFactory.getCategoryMap();
      const categoryTotals = {};
      CategoryFactory.getCategories().forEach(function(cat) {
        categoryTotals[cat] = 0;
      });
      transactions.forEach(function(txn) {
        if (categoryTotals.hasOwnProperty(txn.category)) {
          categoryTotals[txn.category] += txn.amount;
        }
      });
      const labels = Object.keys(categoryTotals);
      const data = labels.map(function(label) {
        return categoryTotals[label];
      });
      return {
        labels: labels,
        data: [data],
        series: ['Spending'],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {display: true},
          scales: {
            yAxes: [{
              ticks: {beginAtZero: true}
            }]
          }
        }
      };
    };
    this.prepareMonthlyTrendData = function(transactions) {
      const monthlyTotals = {};
      transactions.forEach(function(txn) {
        const month = txn.date.substring(0, 7);
        if (!monthlyTotals[month]) {
          monthlyTotals[month] = 0;
        }
        monthlyTotals[month] += txn.amount;
      });
      const sortedMonths = Object.keys(monthlyTotals).sort();
      const labels = sortedMonths;
      const data = sortedMonths.map(function(month) {
        return monthlyTotals[month];
      });
      return {
        labels: labels,
        data: [data],
        series: ['Monthly Spend'],
        options: {
          responsive: true,
          maintainAspectRatio: false,
          legend: {display: true},
          scales: {
            yAxes: [{
              ticks: {beginAtZero: true}
            }]
          }
        }
      };
    };
  }]);
})();