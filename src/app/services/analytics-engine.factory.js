(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsEngineFactory', ['$filter', function($filter) {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      return {
        aggregateByCategory: function(transactions) {
          if (!transactions || transactions.length === 0) {
            return [];
          }
          const totalSpend = transactions.reduce(function(sum, txn) {
            return sum + (txn.amount || 0);
          }, 0);
          const categoryMap = transactions.reduce(function(acc, txn) {
            const cat = txn.category || 'Miscellaneous';
            if (!acc[cat]) {
              acc[cat] = { category: cat, totalAmount: 0, transactionCount: 0 };
            }
            acc[cat].totalAmount += txn.amount || 0;
            acc[cat].transactionCount += 1;
            return acc;
          }, {});
          return Object.keys(categoryMap).map(function(key) {
            const item = categoryMap[key];
            item.percentage = totalSpend > 0 ? (item.totalAmount / totalSpend) * 100 : 0;
            return item;
          });
        },
        calculateMonthlyTrends: function(transactions) {
          if (!transactions || transactions.length === 0) {
            return [];
          }
          const monthMap = transactions.reduce(function(acc, txn) {
            const date = new Date(txn.transactionDate);
            const monthKey = $filter('date')(date, 'yyyy-MM');
            if (!acc[monthKey]) {
              acc[monthKey] = { month: monthKey, totalSpend: 0 };
            }
            acc[monthKey].totalSpend += txn.amount || 0;
            return acc;
          }, {});
          return Object.keys(monthMap).map(function(key) {
            return monthMap[key];
          }).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          });
        }
      };
    }]);
})();