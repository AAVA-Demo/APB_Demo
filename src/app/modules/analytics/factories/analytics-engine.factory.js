(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .factory('AnalyticsEngineFactory', [function() {
      return {
        aggregateByCategory: function(transactions, categoryData) {
          var totalSpend = transactions.reduce(function(sum, txn) {
            return sum + txn.amount;
          }, 0);
          var categoryMap = {};
          categoryData.forEach(function(cat) {
            categoryMap[cat.category] = cat;
          });
          var topCategory = categoryData.reduce(function(max, cat) {
            return cat.totalSpend > max.totalSpend ? cat : max;
          }, categoryData[0]);
          var monthlyTrend = calculateMonthlyTrend(transactions);
          return {
            totalSpend: totalSpend,
            categoryBreakdown: categoryData,
            topCategory: topCategory ? topCategory.category : 'N/A',
            monthlyTrend: monthlyTrend
          };
        },
        filterData: function(analyticsSummary, filters) {
          if (!filters || !filters.category) {
            return analyticsSummary;
          }
          var filteredBreakdown = analyticsSummary.categoryBreakdown.filter(function(cat) {
            return cat.category === filters.category;
          });
          return {
            totalSpend: filteredBreakdown.reduce(function(sum, cat) { return sum + cat.totalSpend; }, 0),
            categoryBreakdown: filteredBreakdown,
            topCategory: filteredBreakdown.length > 0 ? filteredBreakdown[0].category : 'N/A',
            monthlyTrend: analyticsSummary.monthlyTrend
          };
        }
      };
      function calculateMonthlyTrend(transactions) {
        var monthMap = {};
        transactions.forEach(function(txn) {
          var month = new Date(txn.transactionDate).toLocaleString('default', { month: 'short', year: 'numeric' });
          if (!monthMap[month]) {
            monthMap[month] = 0;
          }
          monthMap[month] += txn.amount;
        });
        return Object.keys(monthMap).map(function(month) {
          return { month: month, amount: monthMap[month] };
        });
      }
    }]);
})();