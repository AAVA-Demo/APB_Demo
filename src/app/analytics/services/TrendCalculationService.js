(function() {
  'use strict';
  angular.module('analyticsModule').service('TrendCalculationService', [function() {
    this.calculateMonthlyTrends = function(transactions) {
      const monthMap = new Map();
      transactions.forEach(function(t) {
        const date = new Date(t.transactionDate);
        const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap.has(monthKey)) {
          monthMap.set(monthKey, {month: monthKey, totalSpend: 0, transactionCount: 0});
        }
        const entry = monthMap.get(monthKey);
        entry.totalSpend += t.amount;
        entry.transactionCount++;
      });
      return Array.from(monthMap.values()).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    };
    this.calculateCategoryBreakdown = function(transactions) {
      const categoryMap = new Map();
      let totalAmount = 0;
      transactions.forEach(function(t) {
        if (!categoryMap.has(t.category)) {
          categoryMap.set(t.category, {category: t.category, totalSpend: 0});
        }
        categoryMap.get(t.category).totalSpend += t.amount;
        totalAmount += t.amount;
      });
      const breakdown = Array.from(categoryMap.values());
      breakdown.forEach(function(item) {
        item.percentage = totalAmount > 0 ? (item.totalSpend / totalAmount * 100).toFixed(2) : 0;
      });
      return breakdown.sort(function(a, b) {
        return b.totalSpend - a.totalSpend;
      });
    };
  }]);
})();