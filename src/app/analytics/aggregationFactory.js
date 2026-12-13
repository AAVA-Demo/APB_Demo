(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('AggregationFactory', [function() {
      return {
        aggregateByCategory: function(transactions) {
          const categoryMap = {};
          let totalSpend = 0;
          transactions.forEach(function(txn) {
            totalSpend += txn.amount;
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0 };
            }
            categoryMap[txn.category].totalAmount += txn.amount;
            categoryMap[txn.category].transactionCount++;
          });
          return Object.values(categoryMap).map(function(cat) {
            cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
            return cat;
          });
        },
        aggregateByMonth: function(transactions) {
          const monthMap = {};
          transactions.forEach(function(txn) {
            const month = txn.date.substring(0, 7);
            if (!monthMap[month]) {
              monthMap[month] = { month: month, totalSpend: 0, transactionCount: 0 };
            }
            monthMap[month].totalSpend += txn.amount;
            monthMap[month].transactionCount++;
          });
          return Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
        }
      };
    }]);
})();