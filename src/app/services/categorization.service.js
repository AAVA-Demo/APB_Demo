(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getCategories = function() {
        return categories;
      };
      this.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var totalSpend = 0;
        categories.forEach(function(cat) {
          categoryMap[cat] = {category: cat, totalSpend: 0, transactionCount: 0, percentageOfTotal: 0};
        });
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = {category: cat, totalSpend: 0, transactionCount: 0, percentageOfTotal: 0};
          }
          categoryMap[cat].totalSpend += txn.amount;
          categoryMap[cat].transactionCount++;
          totalSpend += txn.amount;
        });
        var result = [];
        for (var cat in categoryMap) {
          if (categoryMap.hasOwnProperty(cat)) {
            categoryMap[cat].percentageOfTotal = totalSpend > 0 ? (categoryMap[cat].totalSpend / totalSpend * 100).toFixed(2) : 0;
            result.push(categoryMap[cat]);
          }
        }
        return result;
      };
    }]);
})();