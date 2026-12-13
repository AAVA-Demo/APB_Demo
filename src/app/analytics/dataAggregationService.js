(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('dataAggregationService', [function() {
      this.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        transactions.forEach(function(tx) {
          if (!categoryMap[tx.category]) {
            categoryMap[tx.category] = { category: tx.category, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[tx.category].totalAmount += tx.amount;
          categoryMap[tx.category].transactionCount++;
        });
        return Object.keys(categoryMap).map(function(key) { return categoryMap[key]; });
      };
      this.aggregateByMonth = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(tx) {
          var date = new Date(tx.transactionDate);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
          }
          monthMap[monthKey].totalSpend += tx.amount;
          if (!monthMap[monthKey].categoryBreakdown[tx.category]) {
            monthMap[monthKey].categoryBreakdown[tx.category] = { category: tx.category, totalAmount: 0, transactionCount: 0 };
          }
          monthMap[monthKey].categoryBreakdown[tx.category].totalAmount += tx.amount;
          monthMap[monthKey].categoryBreakdown[tx.category].transactionCount++;
        });
        return Object.keys(monthMap).sort().map(function(key) {
          var trend = monthMap[key];
          trend.categoryBreakdown = Object.keys(trend.categoryBreakdown).map(function(catKey) {
            return trend.categoryBreakdown[catKey];
          });
          return trend;
        });
      };
    }]);
})();