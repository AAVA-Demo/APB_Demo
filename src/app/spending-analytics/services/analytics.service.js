(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .service('AnalyticsService', ['TransactionDataService', 'CategorizationFactory', '$q', '$cacheFactory', function(TransactionDataService, CategorizationFactory, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('analyticsCache');
      self.getSpendingAnalytics = function() {
        const cached = cache.get('analytics');
        if (cached) {
          return $q.resolve(cached);
        }
        return TransactionDataService.fetchTransactions(12)
          .then(function(transactions) {
            const categorizedTransactions = transactions.map(function(t) {
              return angular.extend({}, t, {
                category: CategorizationFactory.categorize(t)
              });
            });
            const categorySpending = calculateCategorySpending(categorizedTransactions);
            const monthlyTrends = calculateMonthlyTrends(categorizedTransactions);
            const result = {
              categorySpending: categorySpending,
              monthlyTrends: monthlyTrends,
              transactions: categorizedTransactions
            };
            cache.put('analytics', result);
            return result;
          });
      };
      function calculateCategorySpending(transactions) {
        const categoryMap = {};
        transactions.forEach(function(t) {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = { category: t.category, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[t.category].totalAmount += t.amount;
          categoryMap[t.category].transactionCount++;
        });
        const total = Object.values(categoryMap).reduce(function(sum, c) { return sum + c.totalAmount; }, 0);
        Object.values(categoryMap).forEach(function(c) {
          c.percentage = total > 0 ? (c.totalAmount / total * 100).toFixed(2) : 0;
        });
        return Object.values(categoryMap);
      }
      function calculateMonthlyTrends(transactions) {
        const monthMap = {};
        transactions.forEach(function(t) {
          const month = new Date(t.date).toISOString().substring(0, 7);
          if (!monthMap[month]) {
            monthMap[month] = { month: month, totalSpend: 0, categoryBreakdown: {} };
          }
          monthMap[month].totalSpend += t.amount;
          if (!monthMap[month].categoryBreakdown[t.category]) {
            monthMap[month].categoryBreakdown[t.category] = { category: t.category, totalAmount: 0, transactionCount: 0 };
          }
          monthMap[month].categoryBreakdown[t.category].totalAmount += t.amount;
          monthMap[month].categoryBreakdown[t.category].transactionCount++;
        });
        return Object.values(monthMap).map(function(m) {
          return {
            month: m.month,
            totalSpend: m.totalSpend,
            categoryBreakdown: Object.values(m.categoryBreakdown)
          };
        }).sort(function(a, b) {
          return a.month.localeCompare(b.month);
        });
      }
    }]);
})();