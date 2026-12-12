(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('spendingInsightsFactory', [function() {
      return {
        aggregateByCategory: function(transactions) {
          const categoryMap = {};
          let totalSpend = 0;
          
          transactions.forEach(function(txn) {
            if (txn.transactionType === 'debit') {
              const cat = txn.category || 'Miscellaneous';
              if (!categoryMap[cat]) {
                categoryMap[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
              }
              categoryMap[cat].totalAmount += txn.amount;
              categoryMap[cat].transactionCount++;
              totalSpend += txn.amount;
            }
          });
          
          const categories = Object.values(categoryMap);
          categories.forEach(function(cat) {
            cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100) : 0;
          });
          
          categories.sort(function(a, b) {
            return b.totalAmount - a.totalAmount;
          });
          
          return {
            topCategory: categories.length > 0 ? categories[0].category : null,
            topCategoryAmount: categories.length > 0 ? categories[0].totalAmount : 0,
            categories: categories,
            totalSpend: totalSpend
          };
        }
      };
    }]);
})();