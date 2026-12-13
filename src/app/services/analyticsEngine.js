(function() {
  'use strict';
  angular.module('creditCardApp').service('analyticsEngine', [function() {
    var self = this;
    self.aggregateByCategory = function(transactions) {
      if (!transactions || transactions.length === 0) return [];
      var categoryTotals = {};
      var totalSpend = 0;
      transactions.forEach(function(t) {
        var cat = t.category || 'Miscellaneous';
        if (!categoryTotals[cat]) {
          categoryTotals[cat] = {categoryName: cat, totalSpend: 0, transactionCount: 0};
        }
        categoryTotals[cat].totalSpend += t.amount;
        categoryTotals[cat].transactionCount += 1;
        totalSpend += t.amount;
      });
      var summaries = Object.keys(categoryTotals).map(function(key) {
        var summary = categoryTotals[key];
        summary.percentage = totalSpend > 0 ? (summary.totalSpend / totalSpend * 100).toFixed(2) : 0;
        return summary;
      });
      return summaries.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
    };
  }]);
})();