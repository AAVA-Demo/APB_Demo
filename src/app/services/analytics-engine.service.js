(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsEngineService', ['SPENDING_CATEGORIES', AnalyticsEngineService]);
  function AnalyticsEngineService(SPENDING_CATEGORIES) {
    var vm = this;
    vm.processTransactions = function(transactions) {
      var monthlyTrends = {};
      var categoryBreakdown = {};
      var totalSpend = 0;
      SPENDING_CATEGORIES.forEach(function(cat) {
        categoryBreakdown[cat] = { category: cat, totalSpend: 0, transactionCount: 0, percentage: 0 };
      });
      transactions.forEach(function(txn) {
        var monthKey = new Date(txn.transactionDate).toLocaleString('default', { month: 'short', year: 'numeric' });
        if (!monthlyTrends[monthKey]) {
          monthlyTrends[monthKey] = { month: monthKey, totalSpend: 0, transactionCount: 0 };
        }
        monthlyTrends[monthKey].totalSpend += txn.amount;
        monthlyTrends[monthKey].transactionCount++;
        var category = txn.category || 'Miscellaneous';
        if (categoryBreakdown[category]) {
          categoryBreakdown[category].totalSpend += txn.amount;
          categoryBreakdown[category].transactionCount++;
        }
        totalSpend += txn.amount;
      });
      Object.keys(categoryBreakdown).forEach(function(cat) {
        categoryBreakdown[cat].percentage = totalSpend > 0 ? ((categoryBreakdown[cat].totalSpend / totalSpend) * 100).toFixed(2) : 0;
      });
      return {
        monthlyTrends: Object.values(monthlyTrends),
        categoryBreakdown: Object.values(categoryBreakdown),
        totalTransactions: transactions.length,
        totalSpend: totalSpend
      };
    };
  }
})();