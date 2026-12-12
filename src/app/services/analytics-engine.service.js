(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsEngine', [function() {
      return {
        aggregateByCategory: function(transactions) {
          var categoryMap = {};
          transactions.forEach(function(t) {
            if (!categoryMap[t.category]) {
              categoryMap[t.category] = {category: t.category, totalSpend: 0, transactionCount: 0, monthlyTrend: []};
            }
            categoryMap[t.category].totalSpend += t.amount;
            categoryMap[t.category].transactionCount++;
          });
          var total = Object.keys(categoryMap).reduce(function(sum, key) {
            return sum + categoryMap[key].totalSpend;
          }, 0);
          return Object.keys(categoryMap).map(function(key) {
            var cat = categoryMap[key];
            cat.percentageOfTotal = total > 0 ? (cat.totalSpend / total * 100).toFixed(2) : 0;
            return cat;
          });
        },
        filterByCategory: function(transactions, category) {
          return transactions.filter(function(t) { return t.category === category; });
        },
        calculateMonthlyTrends: function(transactions) {
          var monthMap = {};
          transactions.forEach(function(t) {
            var monthKey = t.date.getFullYear() + '-' + (t.date.getMonth() + 1);
            if (!monthMap[monthKey]) {
              monthMap[monthKey] = {month: monthKey, amount: 0};
            }
            monthMap[monthKey].amount += t.amount;
          });
          return Object.keys(monthMap).map(function(key) { return monthMap[key]; });
        }
      };
    }]);
})();