(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('categorizationService', [function() {
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || !CATEGORIES.includes(txn.category)) {
            txn.category = 'Miscellaneous';
          }
          return txn;
        });
      };
      this.aggregateByCategory = function(transactions) {
        const categoryMap = {};
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
        });
        let totalSpend = 0;
        transactions.forEach(function(txn) {
          const cat = txn.category || 'Miscellaneous';
          if (categoryMap[cat]) {
            categoryMap[cat].totalAmount += txn.amount;
            categoryMap[cat].transactionCount += 1;
            totalSpend += txn.amount;
          }
        });
        Object.keys(categoryMap).forEach(function(cat) {
          if (totalSpend > 0) {
            categoryMap[cat].percentage = (categoryMap[cat].totalAmount / totalSpend * 100).toFixed(2);
          }
        });
        return Object.values(categoryMap);
      };
    }]);
})();