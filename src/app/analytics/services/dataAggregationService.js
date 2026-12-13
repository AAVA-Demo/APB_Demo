(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('dataAggregationService', [function() {
      this.aggregateByCategory = function(transactions) {
        const categoryMap = {};
        let totalAmount = 0;
        transactions.forEach(function(t) {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = {category: t.category, totalAmount: 0, transactionCount: 0};
          }
          categoryMap[t.category].totalAmount += t.amount;
          categoryMap[t.category].transactionCount++;
          totalAmount += t.amount;
        });
        const result = [];
        for (const cat in categoryMap) {
          const item = categoryMap[cat];
          item.percentage = totalAmount > 0 ? (item.totalAmount / totalAmount * 100) : 0;
          result.push(item);
        }
        return result.sort(function(a, b) { return b.totalAmount - a.totalAmount; });
      };
      this.calculateMonthlyTrends = function(transactions) {
        const monthMap = {};
        transactions.forEach(function(t) {
          const date = new Date(t.date);
          const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactions: []};
          }
          monthMap[monthKey].totalSpend += t.amount;
          monthMap[monthKey].transactions.push(t);
        });
        const result = [];
        for (const month in monthMap) {
          const item = monthMap[month];
          item.categoryBreakdown = this.aggregateByCategory(item.transactions);
          delete item.transactions;
          result.push(item);
        }
        return result.sort(function(a, b) { return a.month.localeCompare(b.month); });
      };
    }]);
})();