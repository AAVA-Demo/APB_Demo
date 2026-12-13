(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('TrendService', ['CategoryService', function(CategoryService) {
      return {
        computeMonthlyTrends: function(transactions) {
          if (!transactions || transactions.length === 0) {
            return [];
          }
          var monthMap = new Map();
          transactions.forEach(function(transaction) {
            var date = new Date(transaction.transactionDate);
            var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            if (!monthMap.has(monthKey)) {
              monthMap.set(monthKey, []);
            }
            monthMap.get(monthKey).push(transaction);
          });
          var trends = [];
          monthMap.forEach(function(txns, month) {
            var totalSpend = txns.reduce(function(sum, t) { return sum + t.amount; }, 0);
            var categoryBreakdown = CategoryService.aggregateByCategory(txns);
            trends.push({month: month, totalSpend: totalSpend, categoryBreakdown: categoryBreakdown});
          });
          return trends.sort(function(a, b) { return a.month.localeCompare(b.month); });
        }
      };
    }]);
})();