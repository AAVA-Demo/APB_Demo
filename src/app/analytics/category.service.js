(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('CategoryService', [function() {
      return {
        aggregateByCategory: function(transactions) {
          if (!transactions || transactions.length === 0) {
            return [];
          }
          var categoryMap = new Map();
          var totalSpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          transactions.forEach(function(transaction) {
            var category = transaction.category || 'Miscellaneous';
            if (!categoryMap.has(category)) {
              categoryMap.set(category, {category: category, totalAmount: 0, transactionCount: 0, percentage: 0});
            }
            var catData = categoryMap.get(category);
            catData.totalAmount += transaction.amount;
            catData.transactionCount += 1;
          });
          var result = [];
          categoryMap.forEach(function(value) {
            value.percentage = totalSpend > 0 ? (value.totalAmount / totalSpend) * 100 : 0;
            result.push(value);
          });
          return result.sort(function(a, b) { return b.totalAmount - a.totalAmount; });
        }
      };
    }]);
})();