(function() {
  'use strict';
  angular.module('app.analytics')
    .factory('AggregationFactory', ['CATEGORIES_CONSTANT', function(CATEGORIES_CONSTANT) {
      const cache = {};
      const CACHE_TTL = 300000;
      return {
        computeCategorySpending: function(transactions) {
          const cacheKey = JSON.stringify(transactions.map(t => t.transactionId).sort());
          const cached = cache[cacheKey];
          if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
            return cached.data;
          }
          const categoryMap = {};
          CATEGORIES_CONSTANT.forEach(cat => {
            categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
          });
          let totalSpend = 0;
          transactions.forEach(txn => {
            const cat = txn.category || 'Miscellaneous';
            if (categoryMap[cat]) {
              categoryMap[cat].totalAmount += txn.amount;
              categoryMap[cat].transactionCount += 1;
              totalSpend += txn.amount;
            }
          });
          const result = Object.values(categoryMap).map(item => {
            item.percentage = totalSpend > 0 ? (item.totalAmount / totalSpend * 100).toFixed(2) : 0;
            return item;
          });
          cache[cacheKey] = { data: result, timestamp: Date.now() };
          return result;
        }
      };
    }]);
})();