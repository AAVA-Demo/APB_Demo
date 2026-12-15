(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('CategoryAggregator', ['CATEGORY_DEFINITIONS', function(CATEGORY_DEFINITIONS) {
      return {
        aggregateByCategory: function(transactions) {
          var categoryMap = {};
          var totalSpend = 0;
          CATEGORY_DEFINITIONS.forEach(function(cat) {
            categoryMap[cat.id] = {
              categoryId: cat.id,
              categoryName: cat.name,
              totalAmount: 0,
              transactionCount: 0,
              percentageOfTotal: 0,
              transactions: [],
              color: cat.color
            };
          });
          transactions.forEach(function(txn) {
            var catId = txn.categoryId || 'miscellaneous';
            if (categoryMap[catId]) {
              categoryMap[catId].totalAmount += txn.amount;
              categoryMap[catId].transactionCount++;
              categoryMap[catId].transactions.push(txn);
              totalSpend += txn.amount;
            }
          });
          var categories = [];
          Object.keys(categoryMap).forEach(function(key) {
            var cat = categoryMap[key];
            cat.percentageOfTotal = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
            categories.push(cat);
          });
          categories.sort(function(a, b) { return b.totalAmount - a.totalAmount; });
          return {
            categories: categories,
            totalSpend: totalSpend
          };
        }
      };
    }]);
})();