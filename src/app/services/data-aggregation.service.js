(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAggregationService', DataAggregationService);
  DataAggregationService.$inject = ['TransactionDataFactory', 'CategoryClassificationService', '$q'];
  function DataAggregationService(TransactionDataFactory, CategoryClassificationService, $q) {
    this.getAnalyticsData = function(period) {
      return TransactionDataFactory.getTransactions(period || '12months')
        .then(function(transactions) {
          var categorized = CategoryClassificationService.categorizeTransactions(transactions);
          var monthlyTrends = computeMonthlyTrends(categorized);
          var categoryBreakdown = computeCategoryBreakdown(categorized);
          var totalSpend = categorized.reduce(function(sum, t) { return sum + t.amount; }, 0);
          return {
            monthlyTrends: monthlyTrends,
            categoryBreakdown: categoryBreakdown,
            totalSpend: totalSpend,
            averageMonthlySpend: monthlyTrends.length > 0 ? totalSpend / monthlyTrends.length : 0
          };
        });
    };
    function computeMonthlyTrends(transactions) {
      var monthMap = {};
      transactions.forEach(function(t) {
        var date = new Date(t.transactionDate);
        var monthKey = date.getFullYear() + '-' + (date.getMonth() + 1);
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactionCount: 0};
        }
        monthMap[monthKey].totalSpend += t.amount;
        monthMap[monthKey].transactionCount++;
      });
      return Object.keys(monthMap).map(function(key) { return monthMap[key]; }).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    }
    function computeCategoryBreakdown(transactions) {
      var categoryMap = {};
      var total = 0;
      transactions.forEach(function(t) {
        if (!categoryMap[t.category]) {
          categoryMap[t.category] = {category: t.category, totalSpend: 0, transactionCount: 0};
        }
        categoryMap[t.category].totalSpend += t.amount;
        categoryMap[t.category].transactionCount++;
        total += t.amount;
      });
      return Object.keys(categoryMap).map(function(key) {
        var cat = categoryMap[key];
        cat.percentage = total > 0 ? (cat.totalSpend / total * 100).toFixed(2) : 0;
        return cat;
      });
    }
  }
})();