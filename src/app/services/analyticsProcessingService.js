(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('analyticsProcessingService', [function() {
      var service = {
        aggregateByCategory: aggregateByCategory
      };
      return service;
      function aggregateByCategory(transactions) {
        if (!transactions || transactions.length === 0) {
          return [];
        }
        var categoryMap = {};
        var totalAmount = 0;
        transactions.forEach(function(txn) {
          var cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = {
              category: cat,
              totalAmount: 0,
              transactionCount: 0,
              percentage: 0,
              trend: 'stable'
            };
          }
          categoryMap[cat].totalAmount += txn.amount;
          categoryMap[cat].transactionCount += 1;
          totalAmount += txn.amount;
        });
        var categoryData = [];
        for (var cat in categoryMap) {
          if (categoryMap.hasOwnProperty(cat)) {
            categoryMap[cat].percentage = totalAmount > 0 ? ((categoryMap[cat].totalAmount / totalAmount) * 100).toFixed(2) : 0;
            categoryData.push(categoryMap[cat]);
          }
        }
        categoryData.sort(function(a, b) {
          return b.totalAmount - a.totalAmount;
        });
        return categoryData;
      }
    }]);
})();