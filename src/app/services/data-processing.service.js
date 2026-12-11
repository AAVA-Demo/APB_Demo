(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataProcessingService', [function() {
      var self = this;
      self.aggregateByCategory = function(transactions) {
        var categoryMap = {};
        transactions.forEach(function(t) {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = {category: t.category, totalAmount: 0, transactionCount: 0};
          }
          categoryMap[t.category].totalAmount += t.amount;
          categoryMap[t.category].transactionCount++;
        });
        var result = Object.keys(categoryMap).map(function(key) { return categoryMap[key]; });
        var total = result.reduce(function(sum, item) { return sum + item.totalAmount; }, 0);
        result.forEach(function(item) {
          item.percentage = total > 0 ? (item.totalAmount / total * 100).toFixed(1) : 0;
        });
        return result;
      };
      self.calculateMonthlyTrends = function(transactions) {
        var monthMap = {};
        transactions.forEach(function(t) {
          var monthKey = t.date.getFullYear() + '-' + String(t.date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactions: []};
          }
          monthMap[monthKey].totalSpend += t.amount;
          monthMap[monthKey].transactions.push(t);
        });
        var result = Object.keys(monthMap).sort().map(function(key) {
          return {
            month: key,
            totalSpend: monthMap[key].totalSpend,
            categoryBreakdown: self.aggregateByCategory(monthMap[key].transactions)
          };
        });
        return result;
      };
    }]);
})();