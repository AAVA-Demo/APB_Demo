(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['CategorizationService', function(CategorizationService) {
      this.aggregateInsights = function(transactions) {
        var categoryMap = {};
        var monthMap = {};
        transactions.forEach(function(t) {
          var cat = t.category || CategorizationService.categorize(t);
          if (!categoryMap[cat]) {
            categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[cat].totalAmount += t.amount;
          categoryMap[cat].transactionCount++;
          var monthKey = new Date(t.date).toISOString().substring(0, 7);
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
          }
          monthMap[monthKey].totalSpend += t.amount;
          if (!monthMap[monthKey].categoryBreakdown[cat]) {
            monthMap[monthKey].categoryBreakdown[cat] = { category: cat, totalAmount: 0 };
          }
          monthMap[monthKey].categoryBreakdown[cat].totalAmount += t.amount;
        });
        var totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
        var categoryInsights = Object.keys(categoryMap).map(function(key) {
          var item = categoryMap[key];
          item.percentage = totalSpend > 0 ? (item.totalAmount / totalSpend * 100).toFixed(2) : 0;
          return item;
        });
        var monthlyTrends = Object.keys(monthMap).map(function(key) {
          var item = monthMap[key];
          item.categoryBreakdown = Object.keys(item.categoryBreakdown).map(function(cat) {
            return item.categoryBreakdown[cat];
          });
          return item;
        }).sort(function(a, b) { return a.month.localeCompare(b.month); });
        return { categoryInsights: categoryInsights, monthlyTrends: monthlyTrends };
      };
      this.processAnalytics = function(transactions) {
        return this.aggregateInsights(transactions);
      };
      this.processSpendingData = function(transactions) {
        var result = this.aggregateInsights(transactions);
        return { categorySpending: result.categoryInsights, monthlyTrends: result.monthlyTrends };
      };
    }]);
})();