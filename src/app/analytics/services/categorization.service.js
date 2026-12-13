(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategorizationService', [CategorizationService]);
  function CategorizationService() {
    const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.categorize = function(transactions) {
      const categoryMap = new Map();
      categories.forEach(cat => {
        categoryMap.set(cat, { category: cat, totalAmount: 0, transactionCount: 0 });
      });
      transactions.forEach(tx => {
        const cat = tx.category || 'Miscellaneous';
        if (categoryMap.has(cat)) {
          const data = categoryMap.get(cat);
          data.totalAmount += tx.amount;
          data.transactionCount++;
        }
      });
      return Array.from(categoryMap.values()).filter(c => c.totalAmount > 0);
    };
    this.calculateMonthlyTrend = function(transactions) {
      const monthMap = new Map();
      transactions.forEach(tx => {
        const date = new Date(tx.transactionDate);
        const monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap.has(monthKey)) {
          monthMap.set(monthKey, { month: monthKey, totalSpend: 0 });
        }
        monthMap.get(monthKey).totalSpend += tx.amount;
      });
      return Array.from(monthMap.values()).sort((a, b) => a.month.localeCompare(b.month));
    };
  }
})();