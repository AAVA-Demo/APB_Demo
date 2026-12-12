(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('CategoryClassificationService', [function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.classifyAndAggregate = function(transactions) {
        var categoryTotals = {};
        categories.forEach(function(cat) {
          categoryTotals[cat] = 0;
        });
        transactions.forEach(function(txn) {
          if (categoryTotals.hasOwnProperty(txn.category)) {
            categoryTotals[txn.category] += txn.amount;
          }
        });
        var totalSpend = Object.values(categoryTotals).reduce(function(sum, val) { return sum + val; }, 0);
        return categories.map(function(cat) {
          return {
            category: cat,
            totalSpend: categoryTotals[cat],
            percentage: totalSpend > 0 ? (categoryTotals[cat] / totalSpend * 100) : 0
          };
        }).filter(function(item) {
          return item.totalSpend > 0;
        });
      };
    }]);
})();