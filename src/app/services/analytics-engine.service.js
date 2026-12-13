(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', [AnalyticsEngineService]);
  function AnalyticsEngineService() {
    var service = this;
    service.aggregateData = function(transactions) {
      if (!transactions || transactions.length === 0) {
        return {
          monthlyTrends: [],
          categoryBreakdown: [],
          dateRange: {start: null, end: null}
        };
      }
      var monthlyMap = {};
      var categoryMap = {};
      var totalSpend = 0;
      transactions.forEach(function(txn) {
        var monthKey = new Date(txn.date).toISOString().substring(0, 7);
        monthlyMap[monthKey] = (monthlyMap[monthKey] || 0) + txn.amount;
        categoryMap[txn.category] = (categoryMap[txn.category] || 0) + txn.amount;
        totalSpend += txn.amount;
      });
      var monthlyTrends = Object.keys(monthlyMap).sort().map(function(month) {
        return {month: month, totalSpend: monthlyMap[month]};
      });
      var categoryBreakdown = Object.keys(categoryMap).map(function(category) {
        return {
          category: category,
          amount: categoryMap[category],
          percentage: totalSpend > 0 ? (categoryMap[category] / totalSpend * 100) : 0
        };
      }).sort(function(a, b) { return b.amount - a.amount; });
      var dates = transactions.map(function(t) { return new Date(t.date); });
      return {
        monthlyTrends: monthlyTrends,
        categoryBreakdown: categoryBreakdown,
        dateRange: {
          start: new Date(Math.min.apply(null, dates)),
          end: new Date(Math.max.apply(null, dates))
        }
      };
    };
  }
})();