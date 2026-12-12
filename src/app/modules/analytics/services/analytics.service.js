(function() {
  'use strict';
  angular.module('analytics.module')
    .service('AnalyticsService', ['CategoryService', '$q', function(CategoryService, $q) {
      this.aggregateByCategory = function(transactions) {
        var validTransactions = CategoryService.validateCategories(transactions);
        var categoryMap = {};
        var totalSpending = 0;
        validTransactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {
              categoryName: txn.category,
              totalSpent: 0,
              transactionCount: 0,
              percentageOfTotal: 0,
              trend: 'stable'
            };
          }
          categoryMap[txn.category].totalSpent += txn.amount;
          categoryMap[txn.category].transactionCount++;
          totalSpending += txn.amount;
        });
        var categorySummaries = Object.keys(categoryMap).map(function(key) {
          var summary = categoryMap[key];
          summary.percentageOfTotal = totalSpending > 0 ? (summary.totalSpent / totalSpending * 100).toFixed(2) : 0;
          return summary;
        });
        return {
          categorySummaries: categorySummaries,
          totalSpending: totalSpending
        };
      };
      this.generateChartData = function(categorySummaries) {
        var labels = [];
        var data = [];
        var colors = [];
        categorySummaries.forEach(function(summary) {
          labels.push(summary.categoryName);
          data.push(summary.totalSpent);
          colors.push(CategoryService.getCategoryColor(summary.categoryName));
        });
        return {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: colors
          }]
        };
      };
    }]);
})();