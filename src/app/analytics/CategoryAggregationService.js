(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryAggregationService', ['TransactionDataService', '$q', function(TransactionDataService, $q) {
      const self = this;
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      
      self.getCategorySpend = function() {
        return TransactionDataService.getAllTransactions().then(function(transactions) {
          const categoryMap = {};
          CATEGORIES.forEach(function(cat) {
            categoryMap[cat] = { category: cat, totalSpend: 0, transactionCount: 0 };
          });
          
          transactions.forEach(function(txn) {
            const cat = txn.category || 'Miscellaneous';
            if (categoryMap[cat]) {
              categoryMap[cat].totalSpend += txn.amount;
              categoryMap[cat].transactionCount++;
            }
          });
          
          const totalSpend = Object.values(categoryMap).reduce(function(sum, cat) {
            return sum + cat.totalSpend;
          }, 0);
          
          const result = Object.values(categoryMap).map(function(cat) {
            cat.percentage = totalSpend > 0 ? (cat.totalSpend / totalSpend) * 100 : 0;
            return cat;
          }).filter(function(cat) {
            return cat.totalSpend > 0;
          });
          
          return result;
        });
      };
    }]);
})();