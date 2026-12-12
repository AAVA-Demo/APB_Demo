(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('AnalyticsVisualizationService', ['TransactionAPIService', 'TransactionCategorizationService', '$q', AnalyticsVisualizationService]);
  function AnalyticsVisualizationService(TransactionAPIService, TransactionCategorizationService, $q) {
    var service = {
      getCategorySpending: getCategorySpending
    };
    return service;
    function getCategorySpending() {
      return TransactionAPIService.getTransactions()
        .then(function(transactions) {
          var categorized = TransactionCategorizationService.categorizeTransactions(transactions);
          var categoryMap = {};
          var totalSpend = 0;
          categorized.forEach(function(txn) {
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
            }
            categoryMap[txn.category].totalAmount += txn.amount;
            categoryMap[txn.category].transactionCount++;
            totalSpend += txn.amount;
          });
          var categories = Object.keys(categoryMap).map(function(key) {
            var cat = categoryMap[key];
            cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend) * 100 : 0;
            return cat;
          });
          var chartData = {
            labels: categories.map(function(c) { return c.category; }),
            datasets: [{
              data: categories.map(function(c) { return c.totalAmount; }),
              backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
            }]
          };
          return { categories: categories, chartData: chartData };
        })
        .catch(function(error) {
          console.error('Analytics Visualization Service Error:', error);
          return $q.reject(error);
        });
    }
  }
})();