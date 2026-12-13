(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['CategoryService', '$filter', function(CategoryService, $filter) {
      this.processTransactions = function(transactions) {
        if (!transactions || transactions.length === 0) {
          return {
            categoryData: [],
            monthlyTrendData: []
          };
        }
        const categoryMap = {};
        const monthlyMap = {};
        transactions.forEach(transaction => {
          const category = transaction.category || CategoryService.getCategory(transaction);
          const transactionDate = new Date(transaction.transactionDate);
          const monthKey = $filter('date')(transactionDate, 'yyyy-MM');
          if (!categoryMap[category]) {
            categoryMap[category] = {
              category: category,
              totalAmount: 0,
              transactionCount: 0,
              percentage: 0
            };
          }
          categoryMap[category].totalAmount += transaction.amount;
          categoryMap[category].transactionCount += 1;
          if (!monthlyMap[monthKey]) {
            monthlyMap[monthKey] = {
              month: monthKey,
              totalSpend: 0,
              categoryBreakdown: {}
            };
          }
          monthlyMap[monthKey].totalSpend += transaction.amount;
          if (!monthlyMap[monthKey].categoryBreakdown[category]) {
            monthlyMap[monthKey].categoryBreakdown[category] = 0;
          }
          monthlyMap[monthKey].categoryBreakdown[category] += transaction.amount;
        });
        const totalSpend = Object.values(categoryMap).reduce((sum, cat) => sum + cat.totalAmount, 0);
        Object.values(categoryMap).forEach(cat => {
          cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
        });
        const categoryData = Object.values(categoryMap).sort((a, b) => b.totalAmount - a.totalAmount);
        const monthlyTrendData = Object.values(monthlyMap).sort((a, b) => a.month.localeCompare(b.month));
        return {
          categoryData: categoryData,
          monthlyTrendData: monthlyTrendData
        };
      };
    }]);
})();