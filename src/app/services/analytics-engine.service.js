(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', [function() {
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.processTransactions = function(transactions) {
        if (!transactions || !transactions.length) {
          return {
            categoryData: [],
            trendData: []
          };
        }
        const categoryMap = new Map();
        const monthMap = new Map();
        transactions.forEach(txn => {
          const category = txn.category || 'Miscellaneous';
          const amount = txn.amount || 0;
          const month = txn.date ? txn.date.substring(0, 7) : '';
          if (!categoryMap.has(category)) {
            categoryMap.set(category, { category: category, totalAmount: 0, transactionCount: 0 });
          }
          const catData = categoryMap.get(category);
          catData.totalAmount += amount;
          catData.transactionCount++;
          if (month) {
            if (!monthMap.has(month)) {
              monthMap.set(month, { month: month, totalSpend: 0, categoryBreakdown: new Map() });
            }
            const monthData = monthMap.get(month);
            monthData.totalSpend += amount;
            if (!monthData.categoryBreakdown.has(category)) {
              monthData.categoryBreakdown.set(category, { category: category, totalAmount: 0 });
            }
            monthData.categoryBreakdown.get(category).totalAmount += amount;
          }
        });
        const totalSpend = Array.from(categoryMap.values()).reduce((sum, cat) => sum + cat.totalAmount, 0);
        const categoryData = Array.from(categoryMap.values()).map(cat => {
          cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
          return cat;
        });
        const trendData = Array.from(monthMap.values()).map(month => {
          month.categoryBreakdown = Array.from(month.categoryBreakdown.values());
          return month;
        }).sort((a, b) => a.month.localeCompare(b.month));
        return { categoryData, trendData };
      };
    }]);
})();