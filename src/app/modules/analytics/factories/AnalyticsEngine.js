(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .factory('AnalyticsEngine', [function() {
      return {
        aggregateByCategory: function(transactions) {
          if (!transactions || !Array.isArray(transactions)) {
            return [];
          }
          var categoryMap = new Map();
          var total = 0;
          transactions.forEach(function(tx) {
            var category = tx.category || 'Miscellaneous';
            var amount = tx.amount || 0;
            total += amount;
            if (categoryMap.has(category)) {
              var existing = categoryMap.get(category);
              existing.totalAmount += amount;
              existing.transactionCount += 1;
            } else {
              categoryMap.set(category, {
                category: category,
                totalAmount: amount,
                transactionCount: 1,
                percentage: 0
              });
            }
          });
          var categoryData = [];
          categoryMap.forEach(function(value) {
            value.percentage = total > 0 ? (value.totalAmount / total * 100).toFixed(2) : 0;
            categoryData.push(value);
          });
          categoryData.sort(function(a, b) {
            return b.totalAmount - a.totalAmount;
          });
          return categoryData;
        },
        calculateMonthlyTrends: function(transactions) {
          if (!transactions || !Array.isArray(transactions)) {
            return [];
          }
          var monthMap = new Map();
          transactions.forEach(function(tx) {
            var date = new Date(tx.transactionDate);
            var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
            var amount = tx.amount || 0;
            var category = tx.category || 'Miscellaneous';
            if (monthMap.has(monthKey)) {
              var existing = monthMap.get(monthKey);
              existing.totalSpend += amount;
              var catBreakdown = existing.categoryBreakdown.find(function(c) { return c.category === category; });
              if (catBreakdown) {
                catBreakdown.amount += amount;
              } else {
                existing.categoryBreakdown.push({category: category, amount: amount});
              }
            } else {
              monthMap.set(monthKey, {
                month: date.toLocaleString('default', {month: 'short'}),
                year: date.getFullYear(),
                totalSpend: amount,
                categoryBreakdown: [{category: category, amount: amount}]
              });
            }
          });
          var trendData = [];
          monthMap.forEach(function(value) {
            trendData.push(value);
          });
          trendData.sort(function(a, b) {
            return (a.year * 100 + parseInt(a.month)) - (b.year * 100 + parseInt(b.month));
          });
          return trendData;
        }
      };
    }]);
})();