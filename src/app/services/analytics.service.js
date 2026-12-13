(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$q', 'TransactionService', function($q, TransactionService) {
      this.getSpendingAnalytics = function() {
        return TransactionService.getCategorizedTransactions()
          .then(function(transactions) {
            const categorySpending = {};
            const monthlySpending = {};
            transactions.forEach(function(t) {
              const cat = t.category || 'Miscellaneous';
              categorySpending[cat] = (categorySpending[cat] || 0) + t.amount;
              const month = new Date(t.date).toISOString().slice(0, 7);
              monthlySpending[month] = (monthlySpending[month] || 0) + t.amount;
            });
            const categoryArray = Object.keys(categorySpending).map(function(cat) {
              return { category: cat, amount: categorySpending[cat] };
            });
            const monthlyArray = Object.keys(monthlySpending).sort().map(function(m) {
              return { month: m, amount: monthlySpending[m] };
            });
            const totalSpend = transactions.reduce(function(sum, t) { return sum + (t.amount || 0); }, 0);
            return {
              categorySpending: categoryArray,
              monthlyTrend: monthlyArray,
              totalSpend: totalSpend
            };
          })
          .catch(function(error) {
            console.error('Error computing analytics:', error);
            return $q.reject(error);
          });
      };
    }]);
})();