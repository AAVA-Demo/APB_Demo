(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('CategoryService', [function() {
      this.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        var totalSpend = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {
              category: txn.category,
              totalSpend: 0,
              transactionCount: 0,
              percentage: 0
            };
          }
          categoryMap[txn.category].totalSpend += txn.amount;
          categoryMap[txn.category].transactionCount++;
          totalSpend += txn.amount;
        });
        var categoryArray = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = totalSpend > 0 ? (cat.totalSpend / totalSpend * 100).toFixed(2) : 0;
          return cat;
        });
        return categoryArray.sort(function(a, b) {
          return b.totalSpend - a.totalSpend;
        });
      };
    }]);
})();