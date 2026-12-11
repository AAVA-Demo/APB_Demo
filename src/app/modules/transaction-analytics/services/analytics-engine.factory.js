(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .factory('AnalyticsEngineFactory', [function() {
      return {
        aggregateByCategory: function(transactions) {
          if (!transactions || !transactions.length) return [];
          var categoryMap = {};
          var total = 0;
          transactions.forEach(function(t) {
            var cat = t.category || 'Miscellaneous';
            if (!categoryMap[cat]) {
              categoryMap[cat] = {category: cat, totalSpend: 0, transactionCount: 0};
            }
            categoryMap[cat].totalSpend += t.amount;
            categoryMap[cat].transactionCount++;
            total += t.amount;
          });
          var result = Object.keys(categoryMap).map(function(key) {
            var item = categoryMap[key];
            item.percentage = total > 0 ? (item.totalSpend / total * 100).toFixed(1) : 0;
            return item;
          });
          return result.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
        },
        calculateMonthlyTrends: function(transactions) {
          if (!transactions || !transactions.length) return [];
          var monthMap = {};
          transactions.forEach(function(t) {
            var date = new Date(t.transactionDate);
            var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactions: []};
            }
            monthMap[monthKey].totalSpend += t.amount;
            monthMap[monthKey].transactions.push(t);
          });
          var result = Object.keys(monthMap).map(function(key) {
            return {
              month: monthMap[key].month,
              totalSpend: monthMap[key].totalSpend,
              categoryBreakdown: this.aggregateByCategory(monthMap[key].transactions)
            };
          }, this);
          return result.sort(function(a, b) { return a.month.localeCompare(b.month); });
        }
      };
    }]);
})();