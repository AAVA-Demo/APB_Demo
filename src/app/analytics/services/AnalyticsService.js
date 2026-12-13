(function() {
  'use strict';
  angular.module('analytics')
    .service('AnalyticsService', ['$q', 'TransactionDataFactory', function($q, TransactionDataFactory) {
      this.getAnalyticsSummary = function() {
        return $q.all({
          transactions: TransactionDataFactory.fetchTransactions(12),
          monthlyTrend: TransactionDataFactory.fetchMonthlyTrend()
        }).then(function(results) {
          var categoryBreakdown = {};
          var totalSpend = 0;
          results.transactions.forEach(function(t) {
            if (!categoryBreakdown[t.category]) {
              categoryBreakdown[t.category] = 0;
            }
            categoryBreakdown[t.category] += t.amount;
            totalSpend += t.amount;
          });
          var categoryArray = Object.keys(categoryBreakdown).map(function(cat) {
            return {
              category: cat,
              totalSpend: categoryBreakdown[cat],
              percentage: totalSpend > 0 ? (categoryBreakdown[cat] / totalSpend * 100).toFixed(1) : 0
            };
          });
          return {
            categoryBreakdown: categoryArray,
            monthlyTrend: results.monthlyTrend,
            totalSpend: totalSpend,
            transactionCount: results.transactions.length
          };
        });
      };
    }]);
})();