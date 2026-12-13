(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsService', ['TransactionFactory', 'CategoryService', '$q', function(TransactionFactory, CategoryService, $q) {
    var self = this;
    self.getSpendingInsights = function(startDate, endDate) {
      return TransactionFactory.fetchTransactions(startDate, endDate).then(function(transactions) {
        var categoryGroups = CategoryService.categorizeTransactions(transactions);
        var totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
        var categoryData = Object.keys(categoryGroups).map(function(cat) {
          var catTotal = categoryGroups[cat].reduce(function(sum, t) { return sum + t.amount; }, 0);
          return {
            category: cat,
            totalSpend: catTotal,
            transactionCount: categoryGroups[cat].length,
            percentage: totalSpend > 0 ? (catTotal / totalSpend * 100).toFixed(1) : 0
          };
        }).sort(function(a, b) { return b.totalSpend - a.totalSpend; });
        var monthlyGroups = {};
        transactions.forEach(function(t) {
          var month = t.transactionDate.substring(0, 7);
          if (!monthlyGroups[month]) monthlyGroups[month] = [];
          monthlyGroups[month].push(t);
        });
        var trendData = Object.keys(monthlyGroups).sort().map(function(month) {
          var monthTransactions = monthlyGroups[month];
          var monthTotal = monthTransactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          var monthCategoryGroups = CategoryService.categorizeTransactions(monthTransactions);
          var categoryBreakdown = Object.keys(monthCategoryGroups).map(function(cat) {
            var catTotal = monthCategoryGroups[cat].reduce(function(sum, t) { return sum + t.amount; }, 0);
            return {
              category: cat,
              totalSpend: catTotal,
              transactionCount: monthCategoryGroups[cat].length,
              percentage: monthTotal > 0 ? (catTotal / monthTotal * 100).toFixed(1) : 0
            };
          });
          return {
            month: month,
            totalSpend: monthTotal,
            categoryBreakdown: categoryBreakdown
          };
        });
        return {
          categoryData: categoryData,
          trendData: trendData
        };
      });
    };
  }]);
})();