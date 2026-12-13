(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('analyticsEngineService', ['$q', 'categoryService', function($q, categoryService) {
      this.processAnalytics = function(transactions) {
        return categoryService.getCategoryDefinitions().then(function(categories) {
          var monthlyTrends = calculateMonthlyTrends(transactions);
          var categoryBreakdown = calculateCategoryBreakdown(transactions, categories);
          var totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          return {
            monthlyTrends: monthlyTrends,
            categoryBreakdown: categoryBreakdown,
            totalSpend: totalSpend,
            dateRange: {
              startDate: new Date(Math.min.apply(null, transactions.map(function(t) { return t.transactionDate; }))),
              endDate: new Date(Math.max.apply(null, transactions.map(function(t) { return t.transactionDate; })))
            }
          };
        });
      };
      function calculateMonthlyTrends(transactions) {
        var monthMap = {};
        transactions.forEach(function(t) {
          var monthKey = t.transactionDate.getFullYear() + '-' + String(t.transactionDate.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactionCount: 0};
          }
          monthMap[monthKey].totalSpend += t.amount;
          monthMap[monthKey].transactionCount++;
        });
        var trends = Object.values(monthMap).map(function(m) {
          m.averageSpend = m.totalSpend / m.transactionCount;
          return m;
        });
        return trends.sort(function(a, b) { return a.month.localeCompare(b.month); });
      }
      function calculateCategoryBreakdown(transactions, categories) {
        var categoryMap = {};
        var total = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
        categories.forEach(function(cat) {
          categoryMap[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
        });
        transactions.forEach(function(t) {
          if (categoryMap[t.category]) {
            categoryMap[t.category].totalAmount += t.amount;
            categoryMap[t.category].transactionCount++;
          }
        });
        return Object.values(categoryMap).map(function(c) {
          c.percentage = total > 0 ? ((c.totalAmount / total) * 100).toFixed(2) : 0;
          return c;
        }).filter(function(c) { return c.totalAmount > 0; });
      }
    }]);
})();