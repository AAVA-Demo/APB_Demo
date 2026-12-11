(function() {
  'use strict';
  angular.module('analytics.module')
    .service('analyticsEngineService', ['transactionService', analyticsEngineService]);
  function analyticsEngineService(transactionService) {
    const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.aggregateByCategory = (transactions) => {
      const categoryMap = {};
      CATEGORIES.forEach(cat => {
        categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
      });
      let totalSpend = 0;
      transactions.forEach(txn => {
        const cat = txn.category || 'Miscellaneous';
        if (categoryMap[cat]) {
          categoryMap[cat].totalAmount += txn.amount;
          categoryMap[cat].transactionCount++;
          totalSpend += txn.amount;
        }
      });
      const result = Object.values(categoryMap);
      result.forEach(cat => {
        cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend) * 100 : 0;
      });
      return result;
    };
    this.calculateMonthlyTrends = (transactions) => {
      const monthMap = {};
      transactions.forEach(txn => {
        const date = new Date(txn.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: [] };
        }
        monthMap[monthKey].totalSpend += txn.amount;
      });
      const trends = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
      trends.forEach(trend => {
        const monthTransactions = transactions.filter(t => {
          const date = new Date(t.date);
          const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
          return monthKey === trend.month;
        });
        trend.categoryBreakdown = this.aggregateByCategory(monthTransactions);
      });
      return trends;
    };
  }
})();