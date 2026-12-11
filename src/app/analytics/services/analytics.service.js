(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('AnalyticsService', ['TransactionDataService', 'TransactionCategorizationFactory', '$q', function(TransactionDataService, TransactionCategorizationFactory, $q) {
      const self = this;
      let cache = null;
      let cacheTime = null;
      const CACHE_DURATION = 300000;
      self.getSpendingAnalytics = function(dateRange) {
        const now = Date.now();
        if (cache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        return TransactionDataService.fetchTransactions(dateRange)
          .then(function(transactions) {
            const categorized = TransactionCategorizationFactory.categorizeTransactions(transactions);
            const aggregated = self.aggregateData(categorized, dateRange);
            cache = aggregated;
            cacheTime = now;
            return aggregated;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.aggregateData = function(transactions, dateRange) {
        const monthlyTrends = [];
        const categoryBreakdown = {};
        let totalSpend = 0;
        transactions.forEach(function(txn) {
          const month = new Date(txn.transactionDate).toISOString().substring(0, 7);
          const existing = monthlyTrends.find(function(m) { return m.month === month; });
          if (existing) {
            existing.totalSpend += txn.amount;
          } else {
            monthlyTrends.push({ month: month, totalSpend: txn.amount });
          }
          if (!categoryBreakdown[txn.category]) {
            categoryBreakdown[txn.category] = 0;
          }
          categoryBreakdown[txn.category] += txn.amount;
          totalSpend += txn.amount;
        });
        const categoryArray = Object.keys(categoryBreakdown).map(function(cat) {
          return {
            category: cat,
            totalSpend: categoryBreakdown[cat],
            percentage: totalSpend > 0 ? ((categoryBreakdown[cat] / totalSpend) * 100).toFixed(2) : 0
          };
        });
        return {
          monthlyTrends: monthlyTrends.sort(function(a, b) { return a.month.localeCompare(b.month); }),
          categoryBreakdown: categoryArray,
          totalTransactions: transactions.length,
          dateRange: dateRange
        };
      };
      self.clearCache = function() {
        cache = null;
        cacheTime = null;
      };
    }]);
})();