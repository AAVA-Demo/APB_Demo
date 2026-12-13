(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsEngineFactory', [function() {
      return {
        aggregateByCategory: function(transactions) {
          var categoryMap = {};
          var total = 0;
          transactions.forEach(function(t) {
            if (!categoryMap[t.category]) {
              categoryMap[t.category] = { category: t.category, totalSpent: 0, transactionCount: 0 };
            }
            categoryMap[t.category].totalSpent += t.amount;
            categoryMap[t.category].transactionCount++;
            total += t.amount;
          });
          var result = [];
          for (var cat in categoryMap) {
            categoryMap[cat].percentage = total > 0 ? (categoryMap[cat].totalSpent / total * 100).toFixed(2) : 0;
            result.push(categoryMap[cat]);
          }
          return result.sort(function(a, b) { return b.totalSpent - a.totalSpent; });
        },
        aggregateByMonth: function(transactions) {
          var monthMap = {};
          transactions.forEach(function(t) {
            var monthKey = t.date.getFullYear() + '-' + String(t.date.getMonth() + 1).padStart(2, '0');
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = { month: monthKey, totalSpent: 0 };
            }
            monthMap[monthKey].totalSpent += t.amount;
          });
          var result = [];
          for (var m in monthMap) {
            result.push(monthMap[m]);
          }
          return result.sort(function(a, b) { return a.month.localeCompare(b.month); });
        }
      };
    }]);
})();