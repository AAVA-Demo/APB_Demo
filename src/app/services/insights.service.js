(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('InsightsService', ['CategorizationService', '$filter', InsightsService]);
  function InsightsService(CategorizationService, $filter) {
    var service = {
      generateCategoryInsights: generateCategoryInsights
    };
    return service;
    function generateCategoryInsights(transactions) {
      var categoryMap = {};
      var monthlyMap = {};
      var totalSpend = 0;
      transactions.forEach(function(txn) {
        var amount = txn.amount || 0;
        totalSpend += amount;
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
        }
        categoryMap[txn.category].totalAmount += amount;
        categoryMap[txn.category].transactionCount += 1;
        var monthKey = $filter('date')(txn.transactionDate, 'yyyy-MM');
        if (!monthlyMap[monthKey]) {
          monthlyMap[monthKey] = { month: monthKey, totalSpend: 0 };
        }
        monthlyMap[monthKey].totalSpend += amount;
      });
      var categorySpending = Object.keys(categoryMap).map(function(key) {
        var cat = categoryMap[key];
        cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
        return cat;
      });
      var monthlyTrends = Object.keys(monthlyMap).map(function(key) {
        return monthlyMap[key];
      }).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
      return {
        categorySpending: categorySpending,
        monthlyTrends: monthlyTrends
      };
    }
  }
})();