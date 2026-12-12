(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('DataAggregationFactory', [function() {
      return {
        aggregateByCategory: function(transactions) {
          const categoryMap = {};
          transactions.forEach(function(txn) {
            if (!categoryMap[txn.category]) {
              categoryMap[txn.category] = 0;
            }
            categoryMap[txn.category] += txn.amount;
          });
          const totalAmount = Object.values(categoryMap).reduce(function(sum, amt) { return sum + amt; }, 0);
          const breakdown = Object.keys(categoryMap).map(function(cat) {
            return {
              category: cat,
              total: categoryMap[cat],
              percentage: totalAmount > 0 ? (categoryMap[cat] / totalAmount * 100).toFixed(2) : 0
            };
          });
          breakdown.sort(function(a, b) { return b.total - a.total; });
          return breakdown;
        },
        aggregateByMonth: function(transactions) {
          const monthMap = {};
          transactions.forEach(function(txn) {
            const date = new Date(txn.transactionDate);
            const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = 0;
            }
            monthMap[monthKey] += txn.amount;
          });
          const trend = Object.keys(monthMap).sort().map(function(month) {
            return {
              month: month,
              total: monthMap[month]
            };
          });
          return trend;
        }
      };
    }]);
})();