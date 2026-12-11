(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('dataAnalyticsService', ['$http', function($http) {
      const self = this;
      self.aggregateByCategory = (transactions) => {
        const categoryMap = {};
        let total = 0;
        transactions.forEach(t => {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = 0;
          }
          categoryMap[t.category] += t.amount;
          total += t.amount;
        });
        return Object.keys(categoryMap).map(cat => ({
          category: cat,
          amount: categoryMap[cat],
          percentage: total > 0 ? ((categoryMap[cat] / total) * 100).toFixed(2) : 0
        })).sort((a, b) => b.amount - a.amount);
      };
      self.calculateMonthlyTrends = (transactions) => {
        const monthMap = {};
        transactions.forEach(t => {
          const date = new Date(t.transactionDate);
          const key = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[key]) {
            monthMap[key] = 0;
          }
          monthMap[key] += t.amount;
        });
        return Object.keys(monthMap).sort().map(m => ({
          month: m,
          amount: monthMap[m]
        }));
      };
    }]);
})();