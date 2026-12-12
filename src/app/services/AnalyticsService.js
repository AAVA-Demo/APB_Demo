(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', 'apiEndpoints', function($http, $q, apiEndpoints) {
      this.aggregateByCategory = function(transactions) {
        const categoryMap = {};
        let totalSpend = 0;
        transactions.forEach(function(txn) {
          const cat = txn.category || 'Miscellaneous';
          if (!categoryMap[cat]) {
            categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
          }
          categoryMap[cat].totalAmount += txn.amount;
          categoryMap[cat].transactionCount++;
          totalSpend += txn.amount;
        });
        const result = Object.values(categoryMap);
        result.forEach(function(cat) {
          cat.percentage = totalSpend > 0 ? (cat.totalAmount / totalSpend * 100).toFixed(2) : 0;
        });
        return result;
      };
      this.aggregateByMonth = function(transactions) {
        const monthMap = {};
        transactions.forEach(function(txn) {
          const date = new Date(txn.date);
          const monthKey = date.toLocaleString('default', { month: 'short', year: 'numeric' });
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: [] };
          }
          monthMap[monthKey].totalSpend += txn.amount;
        });
        return Object.values(monthMap).sort(function(a, b) {
          return new Date(a.month) - new Date(b.month);
        });
      };
    }]);
})();