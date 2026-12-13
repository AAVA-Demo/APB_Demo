(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsEngineFactory', ['TransactionService', 'CategoryService', '$q', function(TransactionService, CategoryService, $q) {
      return {
        aggregateData: function(transactions, categories) {
          const categoryMap = {};
          categories.forEach(cat => {
            categoryMap[cat.categoryName] = { category: cat.categoryName, totalSpend: 0, color: cat.color };
          });
          const monthlyMap = {};
          transactions.forEach(txn => {
            if (categoryMap[txn.category]) {
              categoryMap[txn.category].totalSpend += txn.amount;
            }
            const monthKey = new Date(txn.date).toISOString().substring(0, 7);
            if (!monthlyMap[monthKey]) monthlyMap[monthKey] = 0;
            monthlyMap[monthKey] += txn.amount;
          });
          const categoryBreakdown = Object.values(categoryMap).filter(c => c.totalSpend > 0);
          const totalSpend = categoryBreakdown.reduce((sum, c) => sum + c.totalSpend, 0);
          categoryBreakdown.forEach(c => {
            c.percentage = totalSpend > 0 ? ((c.totalSpend / totalSpend) * 100).toFixed(1) : 0;
          });
          categoryBreakdown.sort((a, b) => b.totalSpend - a.totalSpend);
          const monthlyTrends = Object.keys(monthlyMap).sort().map(month => ({
            month: month,
            totalSpend: monthlyMap[month]
          }));
          const topCategory = categoryBreakdown.length > 0 ? categoryBreakdown[0].category : 'N/A';
          return {
            categoryBreakdown: categoryBreakdown,
            monthlyTrends: monthlyTrends,
            topCategory: topCategory,
            periodStart: transactions.length > 0 ? new Date(Math.min(...transactions.map(t => new Date(t.date)))) : null,
            periodEnd: transactions.length > 0 ? new Date(Math.max(...transactions.map(t => new Date(t.date)))) : null
          };
        }
      };
    }]);
})();