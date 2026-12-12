(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsEngineFactory', [function() {
      const factory = {};
      const categoryColors = {
        'Food & Dining': '#FF6384',
        'Fuel': '#36A2EB',
        'Shopping': '#FFCE56',
        'Travel': '#4BC0C0',
        'Entertainment': '#9966FF',
        'Utilities': '#FF9F40',
        'Healthcare': '#FF6384',
        'Education': '#C9CBCF',
        'Miscellaneous': '#4BC0C0'
      };
      factory.aggregateByCategory = function(transactions) {
        const categoryMap = {};
        let totalAmount = 0;
        transactions.forEach(function(txn) {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0, color: categoryColors[txn.category] || '#999' };
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount += 1;
          totalAmount += txn.amount;
        });
        const result = Object.keys(categoryMap).map(function(key) {
          const item = categoryMap[key];
          item.percentage = totalAmount > 0 ? ((item.totalAmount / totalAmount) * 100).toFixed(2) : 0;
          return item;
        });
        return result;
      };
      return factory;
    }]);
})();