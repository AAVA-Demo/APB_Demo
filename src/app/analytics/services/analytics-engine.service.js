(function() {
  'use strict';
  angular.module('analytics.module')
    .service('AnalyticsEngineService', [AnalyticsEngineService]);
  function AnalyticsEngineService() {
    this.calculateTrends = function(transactions) {
      try {
        const monthlyTrends = {};
        const categorySpends = {};
        transactions.forEach(function(txn) {
          const month = new Date(txn.date).toISOString().substring(0, 7);
          if (!monthlyTrends[month]) {
            monthlyTrends[month] = { month: month, totalSpend: 0, transactionCount: 0, categoryBreakdown: {} };
          }
          monthlyTrends[month].totalSpend += txn.amount;
          monthlyTrends[month].transactionCount += 1;
          if (!monthlyTrends[month].categoryBreakdown[txn.category]) {
            monthlyTrends[month].categoryBreakdown[txn.category] = 0;
          }
          monthlyTrends[month].categoryBreakdown[txn.category] += txn.amount;
          if (!categorySpends[txn.category]) {
            categorySpends[txn.category] = { category: txn.category, amount: 0, transactionCount: 0 };
          }
          categorySpends[txn.category].amount += txn.amount;
          categorySpends[txn.category].transactionCount += 1;
        });
        const totalSpend = Object.values(categorySpends).reduce(function(sum, cat) { return sum + cat.amount; }, 0);
        Object.keys(categorySpends).forEach(function(cat) {
          categorySpends[cat].percentage = totalSpend > 0 ? (categorySpends[cat].amount / totalSpend * 100).toFixed(2) : 0;
        });
        return {
          monthlyTrends: Object.values(monthlyTrends).sort(function(a, b) { return a.month.localeCompare(b.month); }),
          categorySpends: Object.values(categorySpends).sort(function(a, b) { return b.amount - a.amount; })
        };
      } catch (error) {
        console.error('Analytics engine error:', error);
        return { monthlyTrends: [], categorySpends: [] };
      }
    };
  }
})();