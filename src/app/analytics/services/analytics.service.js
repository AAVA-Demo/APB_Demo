(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('AnalyticsService', [function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        categories.forEach(function(cat) {
          categoryMap[cat] = {category: cat, totalSpend: 0, transactionCount: 0};
        });
        transactions.forEach(function(txn) {
          if (categoryMap[txn.category]) {
            categoryMap[txn.category].totalSpend += txn.amount;
            categoryMap[txn.category].transactionCount++;
          }
        });
        var result = [];
        for (var cat in categoryMap) {
          categoryMap[cat].totalSpend = parseFloat(categoryMap[cat].totalSpend.toFixed(2));
          result.push(categoryMap[cat]);
        }
        return result;
      };
      this.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var date = new Date(txn.date);
          var monthKey = date.toLocaleString('default', {month: 'short', year: 'numeric'});
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, categoryBreakdown: []};
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        var result = [];
        for (var month in monthMap) {
          monthMap[month].totalSpend = parseFloat(monthMap[month].totalSpend.toFixed(2));
          result.push(monthMap[month]);
        }
        result.sort(function(a, b) {
          return new Date(a.month) - new Date(b.month);
        });
        return result;
      };
      this.formatForChart = function(data, type) {
        if (type === 'category') {
          return {
            labels: data.map(function(d) { return d.category; }),
            datasets: [{
              label: 'Spending by Category',
              data: data.map(function(d) { return d.totalSpend; }),
              backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
            }]
          };
        } else if (type === 'monthly') {
          return {
            labels: data.map(function(d) { return d.month; }),
            datasets: [{
              label: 'Monthly Spend Trend',
              data: data.map(function(d) { return d.totalSpend; }),
              borderColor: '#36A2EB',
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              fill: true
            }]
          };
        }
        return null;
      };
    }]);
})();